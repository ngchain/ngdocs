---
title: Guide
description: >-
  Get started with ngchain: build and run a node, create keys under classical
  or post-quantum signature schemes, send private-by-default transactions,
  deploy and upgrade WebAssembly contracts, and fork a live chain for
  debugging.
outline: [2, 3]
---

# Guide

Hands-on workflows for the ngchain stack. For every protocol rule these tools
ride on — consensus, the private mempool, the contract VM — see the
[paper](https://paper.ngchain.org).

## Getting started {#getting-started}

Build the node and run a throwaway local chain:

```bash
go build -o ngcore ./cmd/ngcore

# ZERONET: minimum difficulty 1, instant local mining, in-memory db
./ngcore --zeronet --in-mem
```

The node serves JSON-RPC on `:52521` (HTTP POST and WebSocket at `/ws`) —
see the [RPC reference](/rpc/).

## Wallet & private transactions {#wallet}

Keys stay local; only signed bytes ever reach a node. Create a key under any
scheme — `secp256k1` (default), or the post-quantum `fndsa512` / `mldsa44` /
`slhdsa128`:

```bash
./ngcore cli key --new --scheme secp256k1
./ngcore cli status
./ngcore cli balance
```

Sending is **private by default**: every effect tx is the reveal half of a
mandatory commit–reveal, and the cli drives the whole flow in one command —
it salts and signs the reveal once, signs the blind commitment, and hands both
to the node, which relays them across the reveal window until they land. The
command returns immediately; you may go offline.

```bash
./ngcore cli send --to <bs58> --value 1.5 --fee 0.0001
#   --commit-fee 0.001   # the anti-spam fee of the blind commitment
```

Under the hood this is `ng_genTransaction` → local sign → `ng_sendPrivateTx`
([RPC reference](/rpc/#tx-composition)).

## Contracts {#contracts}

A contract is a compiled WebAssembly module living at its deployer's own
address. Deploy / upgrade / destroy are one operation
([UUPS](https://paper.ngchain.org/spec/#vm)); the reserved `ng:` hooks
(`ng:main`, `ng:init`, `ng:upgrade`, `ng:validate`) are protocol-bound and every
other export is an ordinary callable method.

```bash
# first deploy opens the slot and goes live at once
./ngcore cli deploy --file contract.wasm --fee 0.0001

# a later deploy upgrades it — authorized by the module's own ng:upgrade hook;
# a module without that hook is immutable
./ngcore cli deploy --file contract_v2.wasm --fee 0.0001

# destroy = deploy with empty code (same authorization)
./ngcore cli destroy --fee 0.0001

# inspect and dry-run against real state (free, nothing lands on chain)
./ngcore cli contract
./ngcore cli call --contract <bs58> --entry balance_of
```

**On-chain host capabilities.** Beyond `kv` storage and `coin` transfers, a
contract can hash (`crypto.blake3`), verify signatures of any account scheme
**plus P-256** for [passkey / WebAuthn](https://paper.ngchain.org/spec/#primitives)
account-abstraction contracts (`crypto.verify`), and read a bias-resistant
[randomness seed](https://paper.ngchain.org/spec/#beacon) (`crypto.random`, the
parent block's commit–reveal RANDAO — domain-separate it per draw). Note that
growing a contract's `kv` locks a small refundable
[storage deposit](https://paper.ngchain.org/spec/#staterent) from its own balance
(refunded on delete / destroy), so keep deployed contracts funded. The full host
ABI is in the [paper](https://paper.ngchain.org/spec/#vm).

## Fork & debug {#fork}

`ngcore fork` forks a **running** chain lazily — state fetched per address on
first touch — into an instant-seal local copy, anvil-style, with receipts,
dry-run, time travel and snapshot/revert:

```bash
./ngcore fork --rpc http://127.0.0.1:52521    # serves its own rpc on :52525
```

Drive it over the `dev_` namespace (`dev_deploy`, `dev_call`, `dev_kv`,
`dev_mine`, `dev_snapshot`/`dev_revert`, …) — the full surface is in the
[RPC reference](/rpc/#fork-tool-methods-ngcore-fork). `ngcore contract-run`
additionally executes JSON test scenarios against the real VM for batch/CI use.
