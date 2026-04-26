import { useWalletAccountTransactionSendingSigner } from '@solana/react';
import { useWallets, UiWallet, UiWalletAccount } from '@wallet-standard/react';
import { observer } from 'mobx-react-lite';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

import { store } from 'store';

type Signer = ReturnType<typeof useWalletAccountTransactionSendingSigner>;

interface SolanaContextState {
  wallets: UiWallet[];
  wallet: UiWallet | null;
  signer: Signer | null;
}

const SolanaContext = createContext<SolanaContextState | undefined>(undefined);

export function useSolanaContext() {
  const context = useContext(SolanaContext);
  if (!context) throw new Error('Solana context provider is not set');
  return context;
}

const SaveToContext = ({
  account,
  setSigner,
}: {
  account: UiWalletAccount;
  setSigner: (signer: Signer) => void;
}) => {
  const signer = useWalletAccountTransactionSendingSigner(account, 'solana:mainnet');

  useEffect(() => {
    setSigner(signer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signer.address]);

  return null;
};

export const SolanaProvider = observer(({ children }: { children: React.ReactNode }) => {
  const { account, selectedWallet } = store.solanaStore;
  const [signer, setSigner] = useState<Signer | null>(null);
  const allWallets = useWallets();

  const wallets = useMemo(() => {
    return allWallets.filter(
      (wallet) =>
        wallet.chains?.some((c) => c.startsWith('solana:')) &&
        wallet.features.includes('standard:connect') &&
        wallet.features.includes('solana:signAndSendTransaction')
    );
  }, [allWallets]);

  const context = useMemo<SolanaContextState>(() => {
    const wallet =
      wallets.find(
        (w) => w.name === selectedWallet && w.accounts.find((acc) => acc.address === account)
      ) || null;

    return {
      wallets,
      wallet,
      signer,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [account, selectedWallet, signer?.address, wallets]);

  const solanaAccount = context.wallet?.accounts[0];

  return (
    <SolanaContext.Provider value={context}>
      {solanaAccount && <SaveToContext account={solanaAccount} setSigner={setSigner} />}
      {children}
    </SolanaContext.Provider>
  );
});
