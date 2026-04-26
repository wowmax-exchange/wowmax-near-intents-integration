import { observer } from 'mobx-react-lite';
import { ChangeEvent, useEffect, useMemo, useState } from 'react';

import { CopyStrategy, CopyStrategyConfigDto } from 'api/copyBotApi';
import { Button } from 'components';
import { useHandleConnectClick } from 'hooks';
import { useSaveSettings } from 'hooks/meme';
import { store } from 'store';
import { PortfolioResponse } from 'types/portfolio';

import * as S from '../../Portfolio.styles';

const MIN_COPY_SIZE_USD = 5;

type SettingsFormState = {
  strategy: CopyStrategy;
  copySize: string;
  maxOrderSizeUSD: string;
  minOrderSizeUSD: string;
  maxPositionSizeUSD: string;
  minLeaderTradeSizeUSD: string;
  maxSlippagePct: string;
  maxBudgetPerLeaderUsd: string;
  maxDailyPurchaseUsd: string;
};

const optionalToString = (value?: number) => (value == null ? '' : String(value));

const getFormState = (portfolio?: PortfolioResponse | null): SettingsFormState => ({
  strategy: (portfolio?.strategy as CopyStrategy) || 'FIXED',
  copySize: optionalToString(portfolio?.copySize),
  maxOrderSizeUSD: optionalToString(portfolio?.maxOrderSizeUSD),
  minOrderSizeUSD: optionalToString(portfolio?.minOrderSizeUSD),
  // maxPositionSizeUSD falls back to the backend default (5) when missing, so
  // older wallet documents that never had this field saved display a sensible
  // value and do not block the Save button with a required-field error.
  maxPositionSizeUSD: optionalToString(portfolio?.maxPositionSizeUSD ?? 5),
  minLeaderTradeSizeUSD: optionalToString(portfolio?.minLeaderTradeSizeUSD),
  maxSlippagePct: optionalToString(portfolio?.maxSlippagePct),
  // Prefer the new name, fall back to the legacy one so existing wallet configs keep working.
  maxDailyPurchaseUsd: optionalToString(
    portfolio?.maxDailyPurchaseUsd ?? portfolio?.maxDailyVolumeUSD
  ),
  maxBudgetPerLeaderUsd: optionalToString(portfolio?.maxBudgetPerLeaderUsd),
});

const parseRequiredNumber = (value: string) => {
  if (!value.trim()) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
};

const parseOptionalNumber = (value: string) => {
  if (!value.trim()) return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
};

const sanitizeStrategyConfig = (config: CopyStrategyConfigDto): CopyStrategyConfigDto => ({
  strategy: config.strategy,
  copySize: config.copySize,
  maxOrderSizeUSD: config.maxOrderSizeUSD,
  minOrderSizeUSD: config.minOrderSizeUSD,
  minLeaderTradeSizeUSD: config.minLeaderTradeSizeUSD,
  maxPositionSizeUSD: config.maxPositionSizeUSD,
  maxSlippagePct: config.maxSlippagePct,
  maxBudgetPerLeaderUsd: config.maxBudgetPerLeaderUsd,
  maxDailyPurchaseUsd: config.maxDailyPurchaseUsd,
});

const getPortfolioStrategyConfig = (portfolio: PortfolioResponse): CopyStrategyConfigDto =>
  sanitizeStrategyConfig({
    strategy: (portfolio.strategy as CopyStrategy) || 'FIXED',
    copySize: portfolio.copySize,
    minLeaderTradeSizeUSD: portfolio.minLeaderTradeSizeUSD,
    maxOrderSizeUSD: portfolio.maxOrderSizeUSD,
    minOrderSizeUSD: portfolio.minOrderSizeUSD,
    maxPositionSizeUSD: portfolio.maxPositionSizeUSD,
    maxSlippagePct: portfolio.maxSlippagePct,
    maxBudgetPerLeaderUsd: portfolio.maxBudgetPerLeaderUsd,
    maxDailyPurchaseUsd: portfolio.maxDailyPurchaseUsd ?? portfolio.maxDailyVolumeUSD,
  });

const buildPayload = (form: SettingsFormState) => {
  const copySize = parseRequiredNumber(form.copySize);
  const maxOrderSizeUSD = parseRequiredNumber(form.maxOrderSizeUSD);
  const minOrderSizeUSD = parseRequiredNumber(form.minOrderSizeUSD);
  const maxPositionSizeUSD = parseRequiredNumber(form.maxPositionSizeUSD);
  const minLeaderTradeSizeUSD = parseOptionalNumber(form.minLeaderTradeSizeUSD);
  const maxSlippagePct = parseOptionalNumber(form.maxSlippagePct);
  const maxDailyPurchaseUsd = parseOptionalNumber(form.maxDailyPurchaseUsd);
  const maxBudgetPerLeaderUsd = parseOptionalNumber(form.maxBudgetPerLeaderUsd);

  const isCopySizeInvalid = copySize == null || copySize < MIN_COPY_SIZE_USD;
  const isMaxOrderInvalid = maxOrderSizeUSD == null || maxOrderSizeUSD <= 0;
  const isMinOrderInvalid = minOrderSizeUSD == null || minOrderSizeUSD <= 0;
  const isMaxPositionInvalid = maxPositionSizeUSD == null || maxPositionSizeUSD <= 0;
  const isMinLeaderTradeInvalid =
    minLeaderTradeSizeUSD === null || (minLeaderTradeSizeUSD != null && minLeaderTradeSizeUSD < 0);
  const isMaxSlippageInvalid =
    maxSlippagePct === null || (maxSlippagePct != null && maxSlippagePct <= 0);
  const isMaxDailyPurchaseInvalid =
    maxDailyPurchaseUsd === null || (maxDailyPurchaseUsd != null && maxDailyPurchaseUsd <= 0);
  const isMaxBudgetPerLeaderInvalid =
    maxBudgetPerLeaderUsd === null || (maxBudgetPerLeaderUsd != null && maxBudgetPerLeaderUsd <= 0);

  const payload =
    isCopySizeInvalid ||
    isMaxOrderInvalid ||
    isMinOrderInvalid ||
    isMaxPositionInvalid ||
    isMinLeaderTradeInvalid ||
    isMaxSlippageInvalid ||
    isMaxDailyPurchaseInvalid
      ? null
      : sanitizeStrategyConfig({
          strategy: form.strategy,
          copySize: copySize as number,
          minLeaderTradeSizeUSD,
          maxOrderSizeUSD: maxOrderSizeUSD as number,
          minOrderSizeUSD: minOrderSizeUSD as number,
          maxPositionSizeUSD: maxPositionSizeUSD as number,
          maxSlippagePct: maxSlippagePct ?? undefined,
          maxBudgetPerLeaderUsd: maxBudgetPerLeaderUsd ?? undefined,
          maxDailyPurchaseUsd: maxDailyPurchaseUsd ?? undefined,
        });

  return {
    payload,
    errors: {
      copySize: isCopySizeInvalid,
      maxOrderSizeUSD: isMaxOrderInvalid,
      minOrderSizeUSD: isMinOrderInvalid,
      maxPositionSizeUSD: isMaxPositionInvalid,
      minLeaderTradeSizeUSD: isMinLeaderTradeInvalid,
      maxSlippagePct: isMaxSlippageInvalid,
      maxBudgetPerLeaderUsd: isMaxBudgetPerLeaderInvalid,
      maxDailyPurchaseUsd: isMaxDailyPurchaseInvalid,
    },
  };
};

const copyAmountLabel = (strategy: CopyStrategy): string => {
  if (strategy === 'PERCENTAGE') return 'Percent of leader purchase (%)';
  if (strategy === 'ADAPTIVE') return 'Base percent (%)';
  return 'USD per purchase';
};

const copyAmountTooltip = (strategy: CopyStrategy) => {
  if (strategy === 'PERCENTAGE') {
    return (
      <>
        Bot spends this <b>percent</b> of the leader purchase size on each copy.
        <br />
        <br />
        Example: 5 = 5%. If leader buys $1,000, you buy $50.
      </>
    );
  }
  if (strategy === 'ADAPTIVE') {
    return (
      <>
        Base <b>percent</b>. For small leader purchases the bot scales up, for large ones it scales
        down. Use the default 5 unless you know what you are doing.
      </>
    );
  }
  return (
    <>
      Bot spends this <b>exact USD amount</b> every time it copies a leader purchase. Minimum $
      {MIN_COPY_SIZE_USD}.
    </>
  );
};

export const Settings = observer(() => {
  const { account } = store.web3Store;
  const { portfolio, setTab } = store.portfolioStore;

  const { handleConnectClick } = useHandleConnectClick();
  const saveSettings = useSaveSettings();

  const [form, setForm] = useState<SettingsFormState>(getFormState(portfolio));
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setForm(getFormState(portfolio));
  }, [portfolio]);

  const { payload, errors } = useMemo(() => buildPayload(form), [form]);

  const isDirty = useMemo(() => {
    if (!portfolio || !payload) return false;
    return JSON.stringify(payload) !== JSON.stringify(getPortfolioStrategyConfig(portfolio));
  }, [payload, portfolio]);

  const hasErrors = Object.values(errors).some(Boolean);

  const setField =
    (field: keyof SettingsFormState) =>
    (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setForm((prev) => ({ ...prev, [field]: event.target.value }));
    };

  const handleReset = () => setForm(getFormState(portfolio));

  const handleCancel = () => {
    handleReset();
    setTab('wallets');
  };

  const handleSave = async () => {
    if (!payload) return;
    setIsSaving(true);
    await saveSettings(payload);
    setIsSaving(false);
  };

  return (
    <S.SettingsContent>
      <S.SettingsIntroText>
        All limits apply to <b>purchases</b> (BUY orders) only. The bot always copies leader sells
        and redeems. Hover <b>i</b> icons for details.
      </S.SettingsIntroText>

      {/* Section 1: How much to spend per copied purchase */}
      <S.SettingsSectionHeader>How much to spend per copied purchase</S.SettingsSectionHeader>
      <S.SettingsGrid>
        <S.SettingsLabel>
          <S.SettingsLabelRow>
            Strategy
            <S.SettingsInfoIcon>
              i
              <S.SettingsTooltip>
                <b>Fixed:</b> always spend the same USD amount on each copy.
                <br />
                <br />
                <b>Percentage:</b> spend X% of what the leader spent. Larger leader trades mean
                larger copies.
                <br />
                <br />
                <b>Adaptive:</b> percentage shrinks on huge leader trades and grows on small ones.
              </S.SettingsTooltip>
            </S.SettingsInfoIcon>
          </S.SettingsLabelRow>
          <S.SettingsSelect value={form.strategy} onChange={setField('strategy')}>
            <option value="FIXED">Fixed</option>
            <option value="PERCENTAGE">Percentage</option>
            <option value="ADAPTIVE">Adaptive</option>
          </S.SettingsSelect>
        </S.SettingsLabel>

        <S.SettingsLabel>
          <S.SettingsLabelRow>
            {copyAmountLabel(form.strategy)}
            <S.SettingsInfoIcon>
              i<S.SettingsTooltip>{copyAmountTooltip(form.strategy)}</S.SettingsTooltip>
            </S.SettingsInfoIcon>
          </S.SettingsLabelRow>
          <S.SettingsInput
            type="number"
            min={form.strategy === 'FIXED' ? MIN_COPY_SIZE_USD : 0}
            step="any"
            placeholder={form.strategy === 'FIXED' ? `Min $${MIN_COPY_SIZE_USD}` : 'e.g. 5'}
            value={form.copySize}
            onChange={setField('copySize')}
            isError={errors.copySize}
          />
          {errors.copySize && form.strategy === 'FIXED' && (
            <S.SettingsMinMax>Minimum is ${MIN_COPY_SIZE_USD}.</S.SettingsMinMax>
          )}
        </S.SettingsLabel>
      </S.SettingsGrid>

      {/* Section 2: Per-purchase limits */}
      <S.SettingsSectionHeader>Per-purchase limits</S.SettingsSectionHeader>
      <S.SettingsGrid>
        <S.SettingsLabel>
          <S.SettingsLabelRow>
            Max purchase size (USD)
            <S.SettingsInfoIcon>
              i
              <S.SettingsTooltip>
                Hard cap on a <b>single copied purchase</b>. If the calculated amount would exceed
                this, it is reduced to this value.
                <br />
                <br />
                Useful mostly with Percentage strategy. For Fixed, set it equal to the USD per
                purchase value.
              </S.SettingsTooltip>
            </S.SettingsInfoIcon>
          </S.SettingsLabelRow>
          <S.SettingsInput
            type="number"
            min={0}
            step="any"
            value={form.maxOrderSizeUSD}
            onChange={setField('maxOrderSizeUSD')}
            isError={errors.maxOrderSizeUSD}
          />
        </S.SettingsLabel>

        <S.SettingsLabel>
          <S.SettingsLabelRow>
            Min purchase size (USD)
            <S.SettingsInfoIcon>
              i
              <S.SettingsTooltip>
                If the calculated purchase is smaller than this, the bot <b>skips it entirely</b>{' '}
                instead of placing a dust-sized order.
                <br />
                <br />
                Polymarket requires $1 minimum, do not go below 1.
              </S.SettingsTooltip>
            </S.SettingsInfoIcon>
          </S.SettingsLabelRow>
          <S.SettingsInput
            type="number"
            min={0}
            step="any"
            value={form.minOrderSizeUSD}
            onChange={setField('minOrderSizeUSD')}
            isError={errors.minOrderSizeUSD}
          />
        </S.SettingsLabel>
      </S.SettingsGrid>

      {/* Section 3: Per-market limits */}
      <S.SettingsSectionHeader>Per-market limits</S.SettingsSectionHeader>
      <S.SettingsGrid>
        <S.SettingsLabel>
          <S.SettingsLabelRow>
            Max total spend per market (USD)
            <S.SettingsInfoIcon>
              i
              <S.SettingsTooltip>
                Maximum total USD you will ever spend buying into the same market (same YES/NO
                token).
                <br />
                <br />
                If the leader adds to their position multiple times, the bot stops copying once the
                cumulative buy cost hits this limit. Subsequent sells free up room again.
                <br />
                <br />
                <b>Recommended:</b> equal to the USD per purchase value so the bot buys at most once
                per market.
              </S.SettingsTooltip>
            </S.SettingsInfoIcon>
          </S.SettingsLabelRow>
          <S.SettingsInput
            type="number"
            min={0}
            step="any"
            value={form.maxPositionSizeUSD}
            onChange={setField('maxPositionSizeUSD')}
            isError={errors.maxPositionSizeUSD}
          />
          <S.SettingsFieldHint>
            Tracks cumulative cost of your purchases (not current market value).
          </S.SettingsFieldHint>
        </S.SettingsLabel>

        <S.SettingsLabel>
          <S.SettingsLabelRow>
            Ignore leader buys below (USD)
            <S.SettingsInfoIcon>
              i
              <S.SettingsTooltip>
                Skip copying any leader purchase smaller than this USD amount. Useful to ignore
                leader dust buys.
                <br />
                <br />
                Leave blank to copy every leader purchase regardless of size.
              </S.SettingsTooltip>
            </S.SettingsInfoIcon>
          </S.SettingsLabelRow>
          <S.SettingsInput
            type="number"
            min={0}
            step="any"
            placeholder="blank = copy all"
            value={form.minLeaderTradeSizeUSD}
            onChange={setField('minLeaderTradeSizeUSD')}
            isError={errors.minLeaderTradeSizeUSD}
          />
        </S.SettingsLabel>
      </S.SettingsGrid>

      {/* Section 4: Safety filters */}
      <S.SettingsSectionHeader>Safety filters</S.SettingsSectionHeader>
      <S.SettingsGrid>
        <S.SettingsLabel>
          <S.SettingsLabelRow>
            Max slippage %
            <S.SettingsInfoIcon>
              i
              <S.SettingsTooltip>
                Skip the copy if the current market price moved more than this percent from the
                leader purchase price.
                <br />
                <br />
                Example: leader bought at 0.50, current 0.62, slippage 24%. If limit is 10%, skip.
                <br />
                <br />
                <b>Recommended:</b> 10%. Audit shows &gt;10% slippage copies have 12% win rate vs
                84% below.
              </S.SettingsTooltip>
            </S.SettingsInfoIcon>
          </S.SettingsLabelRow>
          <S.SettingsInput
            type="number"
            min={0}
            step="any"
            placeholder="Optional"
            value={form.maxSlippagePct}
            onChange={setField('maxSlippagePct')}
          />
        </S.SettingsLabel>

        <S.SettingsLabel>
          <S.SettingsLabelRow>
            Max daily purchase total (USD)
            <S.SettingsInfoIcon>
              i
              <S.SettingsTooltip>
                Total USD the bot is allowed to spend on purchases in a rolling 24-hour window.
                Sells and redeems do not count.
                <br />
                <br />
                Leave empty for no limit. Counter restarts each time you set a new value is not
                needed — the window is rolling, so entries older than 24 hours automatically drop
                off.
              </S.SettingsTooltip>
            </S.SettingsInfoIcon>
          </S.SettingsLabelRow>
          <S.SettingsInput
            type="number"
            min={0}
            step="any"
            placeholder="Optional"
            value={form.maxDailyPurchaseUsd}
            onChange={setField('maxDailyPurchaseUsd')}
          />
        </S.SettingsLabel>

        <S.SettingsLabel>
          <S.SettingsLabelRow>
            Max budget per leader (USD)
            <S.SettingsInfoIcon>
              i
              <S.SettingsTooltip>
                Caps cumulative cost of all open positions copied from this leader.
                <br />
                <br />
                Protects against over-concentration in one trader. If a BUY would exceed the cap,
                the bot <b>clamps</b> the order to fit the remaining budget (or skips if what&apos;s
                left is below the min purchase size).
              </S.SettingsTooltip>
            </S.SettingsInfoIcon>
          </S.SettingsLabelRow>
          <S.SettingsInput
            type="number"
            min={0}
            step="any"
            placeholder="Optional"
            value={form.maxBudgetPerLeaderUsd}
            onChange={setField('maxBudgetPerLeaderUsd')}
          />
        </S.SettingsLabel>
      </S.SettingsGrid>

      <S.SettingsButtons>
        <Button color="grey" isFullWidth onClick={handleReset} disabled={!portfolio || !isDirty}>
          Reset Changes
        </Button>
        {(() => {
          if (!account) {
            return (
              <S.SettingsBlueButton isFullWidth onClick={handleConnectClick}>
                Connect Wallet
              </S.SettingsBlueButton>
            );
          }

          if (isSaving) {
            return (
              <S.SettingsBlueButton isFullWidth disabled>
                Submitting
              </S.SettingsBlueButton>
            );
          }

          if (!payload) {
            return (
              <S.SettingsBlueButton isFullWidth disabled>
                Fix Invalid Fields
              </S.SettingsBlueButton>
            );
          }

          if (!isDirty) {
            return (
              <S.SettingsBlueButton isFullWidth onClick={handleCancel}>
                Cancel
              </S.SettingsBlueButton>
            );
          }

          return (
            <S.SettingsBlueButton isFullWidth onClick={handleSave} disabled={hasErrors}>
              Save Settings
            </S.SettingsBlueButton>
          );
        })()}
      </S.SettingsButtons>
    </S.SettingsContent>
  );
});
