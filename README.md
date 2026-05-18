# 🪙 Unshielded Token dApp — Midnight Blockchain Tutorial

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A complete **unshielded token dApp** built on [Midnight Network](https://midnight.network), featuring a Compact smart contract and a React frontend. This repository accompanies the tutorial *"Building an Unshielded Token dApp with UI on Midnight"*.

---

## 📋 Prerequisites

| Tool             | Version | Purpose                                      |
|------------------|---------|----------------------------------------------|
| Node.js          | ≥ 22    | Runtime                                      |
| npm              | ≥ 10    | Package management                           |
| Docker Desktop   | ≥ 4.0   | Running the Proof Server locally             |
| Compact compiler | ≥ 0.23  | Compiling the smart contract                 |
| Lace wallet (Chrome) | latest | Connecting to Midnight testnet                |

---

## 🚀 Quick Start

### 1. Start the Proof Server

```bash
docker compose up -d
```

Verify it's running:

```bash
curl -s http://127.0.0.1:6300/health
```

### 2. Compile the Contract

```bash
cd contracts
compact compile unshielded-token.compact managed/
cd ..
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Deploy the Contract (on testnet)

```bash
WALLET_ADDRESS="your_midnight_address" npm run deploy
```

Save the printed contract address for the next step.

### 5. Start the Frontend

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser, connect your Lace wallet, and start minting!

---

## 📁 Project Structure

```
unshielded-token-dapp/
├── contracts/
│   ├── unshielded-token.compact     # Compact smart contract
│   └── managed/                     # Compiled artifacts (ZK circuits, keys)
├── src/
│   ├── App.tsx                      # React frontend
│   ├── main.tsx                     # Entry point
│   ├── index.ts                     # TypeScript integration layer
│   ├── deploy.ts                    # Deployment script
│   └── types.ts                     # Type definitions
├── index.html                       # Vite entry HTML
├── vite.config.ts                   # Vite configuration
├── tsconfig.json                    # TypeScript config
├── package.json                     # Dependencies & scripts
├── docker-compose.yml               # Proof Server
└── README.md                        # This file
```

---

## 🧪 Contract Circuits

| Circuit                 | Description                                 |
|-------------------------|---------------------------------------------|
| `mintAndReceiveTokens`  | Mint unshielded tokens & deposit to contract|
| `sendTokensToUser`      | Transfer tokens from contract to a user     |
| `receiveTokens`         | Receive tokens back into the contract       |
| `getTokenType`          | Query the token type identifier             |

---

## 🔓 Unshielded vs Shielded Tokens

**Choose unshielded tokens when:**
- Transparency is required (public treasury, audit trails)
- Compliance needs on-chain visibility
- You're getting started with Midnight development

**Choose shielded tokens (not covered here) when:**
- Privacy is required (salary, business transactions)
- Competitive information must stay confidential

Midnight supports both — this tutorial focuses on the simpler unshielded path.

---

## 🧹 Scripts Reference

| Command            | Description                    |
|--------------------|--------------------------------|
| `npm run dev`      | Start Vite dev server          |
| `npm run build`    | Type-check & production build  |
| `npm run preview`  | Preview production build       |
| `npm run deploy`   | Deploy contract to testnet     |

---

## 📚 Learn More

- [Midnight Documentation](https://docs.midnight.network)
- [Compact Language Guide](https://docs.midnight.network/develop/compact)
- [Midnight MCP](https://www.npmjs.com/package/midnight-mcp)
- [Contributor Hub](https://github.com/midnightntwrk/contributor-hub)
- [Discord](https://discord.com/invite/midnightnetwork)

---

## 📄 License

MIT — feel free to fork and extend.

---

<p align="center">Built with ❤️ for the Midnight community · <a href="https://x.com/search?q=%23MidnightforDevs">#MidnightforDevs</a></p>
