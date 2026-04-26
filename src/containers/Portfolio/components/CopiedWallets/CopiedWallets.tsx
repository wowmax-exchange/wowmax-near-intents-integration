import { observer } from 'mobx-react-lite';
import { useState } from 'react';
import { Address, isAddress } from 'viem';

import { Checkbox, CopyButton, DataView } from 'components';
import { useFollow, useUnfollow } from 'hooks/meme';
import { store } from 'store';
import { cutAddress } from 'utils/helpers';

import * as S from '../../Portfolio.styles';
import { UnfollowConfirmationModal } from '../UnfollowConfirmationModal/UnfollowConfirmationModal';

const parseLeaderAddresses = (value: string) =>
  Array.from(new Set(value.match(/0x[a-fA-F0-9]{40}/g) || []));

export const CopiedWallets = observer(() => {
  const { wallets, portfolioResponse, fetchPortfolio } = store.portfolioStore;
  const isLoading = portfolioResponse.isLoading && !portfolioResponse.data;

  const follow = useFollow();
  const unfollow = useUnfollow();

  const [selectedWallets, setSelectedWallets] = useState<Set<string>>(new Set());
  const [newWalletAddress, setNewWalletAddress] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  // Controls the close-and-unfollow confirmation modal. Populated when the
  // backend rejects a direct DELETE with 409 (open positions still exist).
  const [pendingUnfollowLeaders, setPendingUnfollowLeaders] = useState<Address[]>([]);
  const [isUnfollowModalOpen, setIsUnfollowModalOpen] = useState(false);

  const leadersToUnfollowAll = wallets
    .filter((w) => selectedWallets.has(w.address))
    .map((l) => l.address);

  const handleUnfollowClick = async (leaders: Address[]) => {
    // Try the direct unfollow first — if the backend refuses with 409 it
    // means there are still open positions, and we need to route the user
    // through the confirmation modal. If direct succeeds, we're done.
    const result = await unfollow(leaders, false);

    if (result.success) {
      // Clean pass. Reset bulk selection if we unfollowed in batch.
      if (leaders.length > 1 || selectedWallets.has(leaders[0])) {
        setSelectedWallets(new Set());
      }
      return;
    }

    if (result.hasOpenPositions) {
      setPendingUnfollowLeaders(leaders);
      setIsUnfollowModalOpen(true);
    }
  };

  const handleUnfollowModalClose = () => {
    setIsUnfollowModalOpen(false);
    setPendingUnfollowLeaders([]);
  };

  const handleUnfollowModalComplete = async () => {
    // Modal drove close+unfollow via a different endpoint. Refresh portfolio
    // and clear bulk selection for leaders we just processed.
    await fetchPortfolio(true);
    setSelectedWallets((prev) => {
      const next = new Set(prev);
      pendingUnfollowLeaders.forEach((addr) => next.delete(addr));
      return next;
    });
  };

  const handleAddWallet = async () => {
    const parsedAddresses = parseLeaderAddresses(newWalletAddress);
    if (!parsedAddresses.length || !parsedAddresses.every((address) => isAddress(address))) return;

    setIsAdding(true);
    const success = await follow(parsedAddresses as Address[]);
    if (success) setNewWalletAddress('');
    setIsAdding(false);
  };

  const parsedAddresses = parseLeaderAddresses(newWalletAddress);
  const hasInput = parsedAddresses.length > 0;
  const isValidAddress = hasInput && parsedAddresses.every((address) => isAddress(address));

  const isAllSelected = wallets.length > 0 && selectedWallets.size === wallets.length;
  const isPartialSelected = selectedWallets.size > 0 && selectedWallets.size < wallets.length;

  const handleSelectAll = () => {
    if (isAllSelected) {
      setSelectedWallets(new Set());
    } else {
      setSelectedWallets(new Set(wallets.map((w) => w.address)));
    }
  };

  const handleSelectWallet = (leader: string) => {
    setSelectedWallets((prev) => {
      const next = new Set(prev);
      if (next.has(leader)) {
        next.delete(leader);
      } else {
        next.add(leader);
      }
      return next;
    });
  };

  const getRankEmoji = (rank: number) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return rank;
  };

  if (isLoading) {
    return (
      <S.EmptyState>
        <div>⏳</div>
        <div>Loading wallets...</div>
      </S.EmptyState>
    );
  }

  if (wallets?.length === 0) {
    return (
      <div>
        <S.AddWalletBar>
          <S.AddWalletInput
            type="text"
            placeholder="Paste leader wallets"
            value={newWalletAddress}
            onChange={(e) => setNewWalletAddress(e.target.value)}
          />
          <S.BlueButton onClick={handleAddWallet} disabled={!isValidAddress || isAdding}>
            {isAdding ? '...' : 'Add'}
          </S.BlueButton>
        </S.AddWalletBar>
        <S.EmptyState>
          <div>📭</div>
          <div>No copied wallets</div>
        </S.EmptyState>
      </div>
    );
  }

  return (
    <div>
      {/* Toolbar with add wallet input and bulk actions */}
      <S.AddWalletBar>
        {selectedWallets.size > 0 && (
          <S.AddWalletLeft>
            <S.SelectedCount>{selectedWallets.size} selected</S.SelectedCount>
            {isPartialSelected && (
              <S.SelectAllText onClick={handleSelectAll}>
                Select all {wallets.length}
              </S.SelectAllText>
            )}
            <S.BulkActionButton
              variant="danger"
              onClick={() => handleUnfollowClick([...selectedWallets] as Address[])}
              disabled={leadersToUnfollowAll.length === 0}
            >
              🗑️ Unfollow ({leadersToUnfollowAll.length})
            </S.BulkActionButton>
          </S.AddWalletLeft>
        )}
        <S.AddWalletRight>
          <S.AddWalletInput
            type="text"
            placeholder="Paste leader wallets"
            value={newWalletAddress}
            onChange={(e) => setNewWalletAddress(e.target.value)}
          />
          <S.BlueButton
            size="small"
            onClick={handleAddWallet}
            disabled={!isValidAddress || isAdding}
          >
            {isAdding ? '...' : 'Add'}
          </S.BlueButton>
        </S.AddWalletRight>
      </S.AddWalletBar>

      <S.TableWrapper>
        <S.Table>
          <thead>
            <tr>
              <th style={{ width: '40px' }}>
                <Checkbox checked={isAllSelected} onChange={handleSelectAll} size={18} />
              </th>
              <th style={{ width: '50px' }}>#</th>
              <th>Leader</th>
              <th style={{ textAlign: 'center' }}>Status</th>
              <th style={{ textAlign: 'right' }}>Exposure</th>
              <th style={{ textAlign: 'right' }}>PnL</th>
              <th style={{ textAlign: 'right' }}>ROI</th>
              <th style={{ textAlign: 'center' }}>Positions</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {wallets.map((wallet, index) => {
              const isSelected = selectedWallets.has(wallet.address);
              const alias = wallet.name || wallet.pseudonym;

              return (
                <S.SelectableTr
                  key={wallet.address}
                  isSelected={isSelected}
                  isPaused={!wallet.enabled}
                >
                  <td>
                    <Checkbox
                      checked={isSelected}
                      onChange={() => handleSelectWallet(wallet.address)}
                      size={18}
                    />
                  </td>
                  <td>
                    <S.RankBadge rank={index + 1}>{getRankEmoji(index + 1)}</S.RankBadge>
                  </td>
                  <td>
                    <S.Address>
                      <S.AddressLink
                        href={`https://polygonscan.com/address/${wallet.address}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {cutAddress(wallet.address)}
                      </S.AddressLink>
                      <CopyButton copyText={wallet.address} />
                      {alias && <S.PausedBadge>{alias}</S.PausedBadge>}
                    </S.Address>
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    <S.TokensBadge>{wallet.enabled ? 'Active' : 'Paused'}</S.TokensBadge>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <DataView value={wallet.totalCurrentValue} type="dollars" toFixed={2} />
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <DataView value={wallet.totalPnl} hasSign hasColor type="dollars" toFixed={2} />
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <DataView value={wallet.roi} hasColor hasSign type="percent" toFixed={1} />
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    {wallet.positionsCount > 0 ? (
                      <S.TokensBadge>{wallet.positionsCount} open</S.TokensBadge>
                    ) : (
                      <span style={{ color: '#7497FB', fontSize: '12px' }}>—</span>
                    )}
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <S.ActionButton
                      variant="danger"
                      onClick={() => handleUnfollowClick([wallet.address as Address])}
                    >
                      Stop copying
                    </S.ActionButton>
                  </td>
                </S.SelectableTr>
              );
            })}
          </tbody>
        </S.Table>
      </S.TableWrapper>

      <UnfollowConfirmationModal
        isOpen={isUnfollowModalOpen}
        onClose={handleUnfollowModalClose}
        onUnfollowComplete={handleUnfollowModalComplete}
        leaderAddresses={pendingUnfollowLeaders}
      />
    </div>
  );
});
