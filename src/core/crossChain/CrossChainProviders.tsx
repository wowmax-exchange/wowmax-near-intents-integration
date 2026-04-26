import { BitcoinProvider } from './bitcoin/BitcoinProvider';
import { SolanaProvider } from './solana/SolanaProvider';
import { TronProvider } from './tron/TronProvider';

export const CrossChainProviders = ({ children }: { children: React.ReactNode }) => {
  return (
    <TronProvider>
      <BitcoinProvider>
        <SolanaProvider>{children}</SolanaProvider>
      </BitcoinProvider>
    </TronProvider>
  );
};
