# WOWMAX Near Intents Cross-chain Swap UI

Public mirror of the cross-chain swap interface from WOWMAX
(https://app.wowmax.exchange/swap), published for audit and transparency
of the Near Intents integration.

## What this is

This is a Next.js application that lets users execute cross-chain swaps
between EVM, Bitcoin, Solana, Tron, and Stellar (via Near Intents) using
a non-custodial flow. It is the same source code that powers the
production swap UI on app.wowmax.exchange — only secrets and
unrelated subsystems (copy-trading, portfolio, whitelist, statistics)
have been redacted from this mirror.

The live deployment of the same swap UI is at
https://app.wowmax.exchange/swap (open the **Cross-chain** tab).

## Near Intents integration

The cross-chain flow is powered by the Near Intents protocol via the
[`@defuse-protocol/one-click-sdk-typescript`](https://www.npmjs.com/package/@defuse-protocol/one-click-sdk-typescript)
SDK. The integration code lives under:

- `src/containers/CrossChain/` — UI for the Cross-chain tab
- `src/store/crossChain/` — MobX store managing quotes, balances, and
  intent submission
- `src/store/crossChain/chains/` — per-chain adapters (Bitcoin,
  Solana, Tron, Stellar, EVM)
- `src/core/crossChain/` — wallet provider wrappers for non-EVM chains
  (Bitcoin via [`@gobob/sats-wagmi`](https://www.npmjs.com/package/@gobob/sats-wagmi),
  Solana via [`@solana/kit`](https://www.npmjs.com/package/@solana/kit),
  Tron via [`@tronweb3/tronwallet-adapter-react-hooks`](https://www.npmjs.com/package/@tronweb3/tronwallet-adapter-react-hooks))
- `src/hooks/crossChain/` — React hooks for connecting wallets and
  reading balances on each supported chain

## Stellar support

Stellar is supported as a destination/source chain through Near Intents
itself (Defuse Protocol has Stellar as a supported settlement
network) — no separate Stellar SDK is bundled in this UI. The Near
Intents SDK handles Stellar address validation, deposit address
generation, and settlement; the WOWMAX UI simply exposes Stellar
alongside the other supported chains in the chain selector.

## Getting started

```bash
yarn install
cp .env.example .env.local
# fill in NEXT_PUBLIC_SENTRY_DSN if you want error reporting
yarn dev
```

The default API URLs in `src/consts/index.ts` point at WOWMAX's
production aggregator (`api-gateway.wowmax.exchange`); these are public
HTTP endpoints used by the live site.

## Structure

```
src/
  containers/          # Top-level UI sections
    Swap/              # Single-chain swap tab
    CrossChain/        # Near Intents-powered cross-chain swap tab
  core/
    crossChain/        # Non-EVM wallet provider wrappers
  store/               # MobX stores
    crossChain/        # Cross-chain quote / intent state
    swap/              # Single-chain swap state
    web3/              # EVM wallet connection
  hooks/
    crossChain/        # Per-chain wallet hooks
    useSwap/           # Single-chain swap hook
  api/                 # WOWMAX API clients
  pages/               # Next.js pages (only swap exposed in this mirror)
```

## What was redacted from this mirror

- Hardcoded Sentry DSNs replaced with `NEXT_PUBLIC_SENTRY_DSN` env var
- Hardcoded Ramp API key replaced with `NEXT_PUBLIC_RAMP_API_KEY` env var
- `src/pages/` for copy-trading, portfolio, whitelist, statistics, ct,
  copybot — these belong to other WOWMAX subsystems unrelated to the
  swap functionality and are kept private. The `containers/` and
  `store/` code for those subsystems is left in place because removing
  it would break the build of the swap tabs (shared layout, shared
  stores), and because the goal of this mirror is an honest snapshot
  of the swap source, not a minimised distribution.

Beyond those redactions, this mirror is byte-identical to the
production swap UI source.

## License

Proprietary. Published for audit purposes; not licensed for
redistribution or commercial use without written permission from
WOWMAX Limited.
