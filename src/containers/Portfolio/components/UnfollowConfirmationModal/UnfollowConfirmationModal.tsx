import { useCallback, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { Address } from 'viem';

import {
  CloseAndUnfollowAttempt,
  CloseAndUnfollowResponse,
  LeaderOpenPositionDto,
  closeAndUnfollow,
  listLeaderOpenPositions,
} from 'api/copyBotApi';
import { Modal } from 'components';
import { useCopyBotAuth } from 'hooks';
import { store } from 'store';

import * as S from './UnfollowConfirmationModal.styles';

export type UnfollowConfirmationModalProps = {
  /** Open state controlled by parent. */
  isOpen: boolean;
  /** Called when the user cancels or the unfollow completes. */
  onClose: () => void;
  /**
   * Called after a successful unfollow so the parent can refresh portfolio,
   * reset selection, show toasts, etc.
   */
  onUnfollowComplete: () => void;
  /**
   * One or more leader addresses to unfollow. Single-select from the row
   * 'Stop copying' button or multi-select from the bulk bar.
   */
  leaderAddresses: Address[];
};

type Phase = 'loading' | 'confirm' | 'closing' | 'done';

type LeaderPositionsBundle = {
  leaderAddress: Address;
  positions: LeaderOpenPositionDto[];
};

export const UnfollowConfirmationModal = ({
  isOpen,
  onClose,
  onUnfollowComplete,
  leaderAddresses,
}: UnfollowConfirmationModalProps) => {
  const { account } = store.web3Store;
  const { getAccessToken, clearAccessToken } = useCopyBotAuth();

  const [phase, setPhase] = useState<Phase>('loading');
  const [bundles, setBundles] = useState<LeaderPositionsBundle[]>([]);
  const [attempts, setAttempts] = useState<
    Array<CloseAndUnfollowAttempt & { leaderAddress: Address }>
  >([]);
  const [completedLeaders, setCompletedLeaders] = useState<number>(0);
  const [hasFailures, setHasFailures] = useState(false);

  const totalPositions = bundles.reduce((sum, b) => sum + b.positions.length, 0);

  const resetState = useCallback(() => {
    setPhase('loading');
    setBundles([]);
    setAttempts([]);
    setCompletedLeaders(0);
    setHasFailures(false);
  }, []);

  // Load positions for all selected leaders when modal opens.
  useEffect(() => {
    if (!isOpen || !account || leaderAddresses.length === 0) return;

    let cancelled = false;
    resetState();

    (async () => {
      try {
        const token = await getAccessToken(account);
        const loaded = await Promise.all(
          leaderAddresses.map(async (leaderAddress) => {
            const resp = await listLeaderOpenPositions(account, leaderAddress, token);
            return { leaderAddress, positions: resp.positions };
          })
        );
        if (cancelled) return;
        setBundles(loaded);
        setPhase('confirm');
      } catch (err: any) {
        if (cancelled) return;
        if (err?.response?.status === 401) {
          clearAccessToken(account);
        }
        console.error('Failed to load open positions for leaders:', err);
        toast.error('Failed to load open positions. Please try again.');
        onClose();
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [isOpen, account, leaderAddresses, getAccessToken, clearAccessToken, onClose, resetState]);

  const handleCloseAndUnfollow = async () => {
    if (!account) return;

    setPhase('closing');
    setAttempts([]);
    setCompletedLeaders(0);
    setHasFailures(false);

    try {
      const token = await getAccessToken(account);

      let successCount = 0;
      let failureCount = 0;

      // Process leaders one at a time so the user sees per-leader progress.
      // The backend already sequentially closes positions within a single
      // leader — here we just serialize across leaders.
      for (const bundle of bundles) {
        try {
          const result: CloseAndUnfollowResponse = await closeAndUnfollow(
            account,
            bundle.leaderAddress,
            token
          );
          setAttempts((prev) => [
            ...prev,
            ...result.attempts.map((a) => ({ ...a, leaderAddress: bundle.leaderAddress })),
          ]);
          if (result.unfollowed) {
            successCount += 1;
          } else {
            failureCount += 1;
            setHasFailures(true);
          }
        } catch (err: any) {
          failureCount += 1;
          setHasFailures(true);
          setAttempts((prev) => [
            ...prev,
            ...bundle.positions.map((p) => ({
              leaderAddress: bundle.leaderAddress,
              conditionId: p.conditionId,
              asset: p.asset,
              title: p.title,
              closed: false,
              soldTokens: 0,
              closeValue: 0,
              error: err?.response?.data?.message || err?.message || 'Request failed',
            })),
          ]);
        } finally {
          setCompletedLeaders((n) => n + 1);
        }
      }

      setPhase('done');

      if (failureCount === 0) {
        toast.success(
          successCount === 1
            ? 'Leader unfollowed and all positions closed'
            : `${successCount} leaders unfollowed and all positions closed`
        );
        onUnfollowComplete();
      } else if (successCount > 0) {
        toast.warning(
          `Partially complete: ${successCount} leader(s) unfollowed, ${failureCount} left in place due to close failures.`
        );
        onUnfollowComplete();
      } else {
        toast.error('Could not close all positions. Leaders were NOT unfollowed.');
      }
    } catch (err: any) {
      if (err?.response?.status === 401 && account) {
        clearAccessToken(account);
      }
      console.error('Failed to close-and-unfollow:', err);
      toast.error('Failed to complete unfollow. Please try again.');
      setPhase('confirm');
    }
  };

  const canCloseModal = phase !== 'closing';
  const handleRequestClose = canCloseModal ? onClose : undefined;

  return (
    <Modal isOpen={isOpen} onRequestClose={handleRequestClose} maxWidth={560}>
      <S.ModalHeader>
        <S.ModalTitle>
          {phase === 'done' && !hasFailures
            ? 'Unfollow complete'
            : phase === 'done' && hasFailures
            ? 'Unfollow partially complete'
            : phase === 'closing'
            ? 'Closing positions...'
            : 'Unfollow with open positions?'}
        </S.ModalTitle>
      </S.ModalHeader>

      <S.ModalBody>
        {phase === 'loading' && <S.LoadingMessage>Checking open positions...</S.LoadingMessage>}

        {phase === 'confirm' && (
          <>
            {totalPositions === 0 ? (
              // This shouldn't happen — parent hook pre-checks and routes to
              // direct DELETE — but handle defensively just in case.
              <S.InfoText>
                No open positions found. Press &quot;Unfollow&quot; to complete.
              </S.InfoText>
            ) : (
              <>
                <S.InfoText>
                  You are about to unfollow{' '}
                  <strong>
                    {leaderAddresses.length === 1
                      ? '1 leader'
                      : `${leaderAddresses.length} leaders`}
                  </strong>
                  , but{' '}
                  <strong>
                    {totalPositions === 1 ? '1 position is' : `${totalPositions} positions are`}{' '}
                    still open
                  </strong>
                  . Closing them first preserves your ability to see them in the portfolio. Proceed?
                </S.InfoText>

                <S.PositionsList>
                  {bundles.map((bundle) =>
                    bundle.positions.map((position) => (
                      <S.PositionRow
                        key={`${bundle.leaderAddress}:${position.conditionId}:${position.asset}`}
                      >
                        <S.PositionTitle>{position.title || '(no title)'}</S.PositionTitle>
                        <S.PositionMeta>
                          {position.outcome && <span>{position.outcome}</span>}
                          <span>${position.currentValue.toFixed(2)}</span>
                        </S.PositionMeta>
                      </S.PositionRow>
                    ))
                  )}
                </S.PositionsList>
              </>
            )}

            <S.ButtonRow>
              <S.SecondaryButton onClick={onClose}>Cancel</S.SecondaryButton>
              <S.DangerButton onClick={handleCloseAndUnfollow}>
                {totalPositions === 0
                  ? 'Unfollow'
                  : `Close ${totalPositions} position${
                      totalPositions === 1 ? '' : 's'
                    } and unfollow`}
              </S.DangerButton>
            </S.ButtonRow>
          </>
        )}

        {phase === 'closing' && (
          <>
            <S.InfoText>
              Closing {totalPositions} position
              {totalPositions === 1 ? '' : 's'}
              {leaderAddresses.length > 1 ? ` across ${leaderAddresses.length} leaders` : ''}. This
              may take a minute depending on relayer quota.
            </S.InfoText>

            <S.ProgressBar>
              <S.ProgressFill
                percent={
                  leaderAddresses.length === 0
                    ? 0
                    : (completedLeaders / leaderAddresses.length) * 100
                }
              />
            </S.ProgressBar>
            <S.ProgressText>
              {completedLeaders} of {leaderAddresses.length} leaders processed
            </S.ProgressText>

            {attempts.length > 0 && (
              <S.AttemptsList>
                {attempts.map((attempt) => (
                  <S.AttemptRow
                    key={`${attempt.leaderAddress}:${attempt.conditionId}:${attempt.asset}`}
                    success={attempt.closed}
                  >
                    <S.AttemptIcon success={attempt.closed}>
                      {attempt.closed ? '✓' : '✗'}
                    </S.AttemptIcon>
                    <S.AttemptTitle>{attempt.title || '(no title)'}</S.AttemptTitle>
                    {!attempt.closed && attempt.error && (
                      <S.AttemptError>{attempt.error}</S.AttemptError>
                    )}
                  </S.AttemptRow>
                ))}
              </S.AttemptsList>
            )}
          </>
        )}

        {phase === 'done' && (
          <>
            <S.InfoText>
              {hasFailures
                ? `Some positions failed to close. Leaders with failures were NOT unfollowed so you can retry. Successful leaders have been removed.`
                : `All positions closed successfully. ${
                    leaderAddresses.length === 1 ? 'Leader' : 'All leaders'
                  } unfollowed.`}
            </S.InfoText>

            <S.AttemptsList>
              {attempts.map((attempt) => (
                <S.AttemptRow
                  key={`${attempt.leaderAddress}:${attempt.conditionId}:${attempt.asset}`}
                  success={attempt.closed}
                >
                  <S.AttemptIcon success={attempt.closed}>
                    {attempt.closed ? '✓' : '✗'}
                  </S.AttemptIcon>
                  <S.AttemptTitle>{attempt.title || '(no title)'}</S.AttemptTitle>
                  {attempt.closed ? (
                    <S.AttemptMeta>${attempt.closeValue.toFixed(2)}</S.AttemptMeta>
                  ) : (
                    attempt.error && <S.AttemptError>{attempt.error}</S.AttemptError>
                  )}
                </S.AttemptRow>
              ))}
            </S.AttemptsList>

            <S.ButtonRow>
              {hasFailures && (
                <S.SecondaryButton onClick={handleCloseAndUnfollow}>Retry failed</S.SecondaryButton>
              )}
              <S.DangerButton onClick={onClose}>Close</S.DangerButton>
            </S.ButtonRow>
          </>
        )}
      </S.ModalBody>
    </Modal>
  );
};
