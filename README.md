# TraceLedger Monorepo

Decentralized supply chain traceability on Stellar/Soroban.

## Structure

```
traceledger-monorepo/
├── apps/
│   ├── frontend/        # Next.js 14 app
│   └── backend/         # Express API
├── contracts/
│   └── traceledger/     # Soroban smart contract (Rust)
├── packages/
│   └── sdk/             # Shared TypeScript client for the contract
├── Cargo.toml           # Cargo workspace
├── pnpm-workspace.yaml  # pnpm workspace
└── turbo.json           # Turborepo pipeline
```

## Prerequisites

- Node.js ≥ 20, pnpm ≥ 9
- Rust + `wasm32-unknown-unknown` target
- [Stellar CLI](https://developers.stellar.org/docs/tools/developer-tools/cli/stellar-cli)

## Getting started

```bash
# Install JS dependencies
pnpm install

# Build all TS packages and apps
pnpm build

# Run frontend + backend in dev mode
pnpm dev
```

## Smart contract

```bash
# Build the Soroban contract
cargo build --release --target wasm32-unknown-unknown -p traceledger

# Run contract tests
cargo test -p traceledger

# Deploy to testnet (requires Stellar CLI)
stellar contract deploy \
  --wasm target/wasm32-unknown-unknown/release/traceledger.wasm \
  --network testnet
```

## Environment

Copy `apps/backend/.env.example` to `apps/backend/.env` and fill in `CONTRACT_ID` after deploying.
