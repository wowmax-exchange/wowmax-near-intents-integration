import { toast } from 'react-toastify';
import { Address } from 'viem';

import { removeLeader, removeLeaders } from 'api/copyBotApi';
import { useCopyBotAuth } from 'hooks';
import { store } from 'store';

export type UnfollowResult = {
  /** Leader(s) successfully removed. */
  success: boolean;
  /**
   * Backend refused with 409 because at least one of the leaders has
   * open positions. Caller (CopiedWallets) should open the confirmation
   * modal. No toast was shown for this case.
   */
  hasOpenPositions?: boolean;
};

export const useUnfollow = () => {
  const { account } = store.web3Store;
  const { fetchPortfolio } = store.portfolioStore;
  const { getAccessToken, clearAccessToken } = useCopyBotAuth();

  /**
   * Direct unfollow. Returns:
   *   - { success: true }                 — leader removed cleanly
   *   - { success: false, hasOpenPositions: true } — backend refused (409),
   *     caller should open the UnfollowConfirmationModal
   *   - { success: false }                — any other failure (toast shown)
   */
  const unfollow = async (leaders: Address[], _shouldSell: boolean): Promise<UnfollowResult> => {
    if (!account || !leaders.length) return { success: false };

    try {
      const token = await getAccessToken(account);

      if (leaders.length === 1) {
        await removeLeader(account, leaders[0], token);
      } else {
        await removeLeaders(account, { addresses: leaders }, token);
      }

      await fetchPortfolio(true);
      toast.success(leaders.length === 1 ? 'Leader removed' : 'Leaders removed');
      return { success: true };
    } catch (err: any) {
      if (err?.response?.status === 401) {
        clearAccessToken(account);
      }

      // Backend returns 409 Conflict when a leader still has open
      // positions. The caller is expected to open the close-and-unfollow
      // confirmation modal in that case; we don't toast a generic error.
      if (err?.response?.status === 409) {
        return { success: false, hasOpenPositions: true };
      }

      console.error('Failed to remove leader:', err);
      toast.error('Failed to remove leader');
      return { success: false };
    }
  };

  return unfollow;
};
