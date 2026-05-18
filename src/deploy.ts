/**
 * Deployment script for the Unshielded Token dApp on Midnight.
 *
 * Usage:
 *   npx ts-node src/deploy.ts
 *
 * Prerequisites:
 *   - Docker Proof Server running on localhost:6300
 *   - Midnight wallet with testnet funds (get from faucet)
 *   - Node.js 22+ with npm dependencies installed
 */

import { setupContract, deployTokenContract } from './index';
import { DEFAULT_CONFIG } from './types';

async function main() {
  console.log('=== Midnight Unshielded Token Deploy ===\n');

  // 1. Gather inputs
  const walletAddress = process.env.WALLET_ADDRESS || '';
  const password = process.env.WALLET_PASSWORD || 'dev-password';

  if (!walletAddress) {
    console.error('ERROR: Set WALLET_ADDRESS env var to your Midnight wallet address.');
    process.exit(1);
  }

  // 2. Load compiled contract artifacts
  const compiledContract = require('../contracts/managed/unshielded-token.compact/contract/index.js');

  // 3. Set up providers
  console.log('Connecting to network...');
  console.log(`  Indexer:    ${DEFAULT_CONFIG.indexerUrl}`);
  console.log(`  Proof Svr:  ${DEFAULT_CONFIG.proofServerUrl}`);
  console.log(`  Wallet:     ${walletAddress}\n`);

  const providers = await setupContract(
    walletAddress,
    password,
    compiledContract,
  );

  // 4. Deploy
  console.log('Deploying unshielded token contract...');
  const deployed = await deployTokenContract(providers, compiledContract);

  console.log('\n✅ Contract deployed successfully!');
  console.log(`   Address: ${deployed.deployTxData.public.contractAddress}`);

  // 5. Save address for later use
  console.log(`\nRun your frontend with:\n   NEXT_PUBLIC_CONTRACT_ADDRESS=${deployed.deployTxData.public.contractAddress} npm run dev`);
}

main().catch((err) => {
  console.error('Deployment failed:', err);
  process.exit(1);
});
