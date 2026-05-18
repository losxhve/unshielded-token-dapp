import { setNetworkId } from '@midnight-ntwrk/midnight-js-network-id';
import { levelPrivateStateProvider } from '@midnight-ntwrk/midnight-js-level-private-state-provider';
import { indexerPublicDataProvider } from '@midnight-ntwrk/midnight-js-indexer-public-data-provider';
import { httpClientProofProvider } from '@midnight-ntwrk/midnight-js-http-client-proof-provider';
import { FetchZkConfigProvider } from '@midnight-ntwrk/midnight-js-fetch-zk-config-provider';
import { deployContract, findDeployedContract } from '@midnight-ntwrk/midnight-js-contracts';
import type { MidnightProviders } from '@midnight-ntwrk/midnight-js-types';
import { ContractConfig, DEFAULT_CONFIG } from './types';

// ============================================================================
// Midnight Unshielded Token — TypeScript Integration Layer
// ============================================================================

/**
 * Initialises the Midnight providers for the unshielded token dApp.
 *
 * @param walletAddress - The user's Midnight wallet address
 * @param password      - Password for encrypting the local private state store
 * @param compiledContract - The compiled contract bundle
 * @param config        - Optional overrides for network endpoints
 */
export async function setupContract(
  walletAddress: string,
  password: string,
  compiledContract: any,
  config: ContractConfig = DEFAULT_CONFIG,
) {
  setNetworkId(config.networkId);

  const zkConfigProvider = new FetchZkConfigProvider(
    `/zk/${compiledContract.name}`,
  );

  const providers: MidnightProviders = {
    privateStateProvider: levelPrivateStateProvider({
      privateStoragePasswordProvider: () => password,
      accountId: walletAddress,
    }),
    publicDataProvider: indexerPublicDataProvider(
      config.indexerUrl,
      config.indexerWsUrl,
    ),
    zkConfigProvider,
    proofProvider: httpClientProofProvider(
      config.proofServerUrl,
      zkConfigProvider,
    ),
  };

  return providers;
}

/**
 * Deploys a fresh unshielded-token contract to the Midnight network.
 */
export async function deployTokenContract(
  providers: MidnightProviders,
  compiledContract: any,
) {
  const deployed = await deployContract(providers, {
    compiledContract,
    privateStateId: 'unshielded-token',
    initialPrivateState: {},
  });

  console.log(
    'Contract deployed at:',
    deployed.deployTxData.public.contractAddress,
  );
  return deployed;
}

/**
 * Loads an already-deployed contract by address.
 */
export async function getContract(
  providers: MidnightProviders,
  contractAddress: string,
  compiledContract: any,
) {
  return await findDeployedContract(providers, {
    contractAddress,
    compiledContract,
    privateStateId: 'unshielded-token',
    initialPrivateState: {},
  });
}

/**
 * Mints `amount` unshielded tokens and deposits them into the contract.
 */
export async function mintTokens(contract: any, amount: bigint) {
  const tx = await contract.callTx.mintAndReceiveTokens(amount);
  console.log('Mint tx:', tx.public.txId);
  return tx;
}

/**
 * Sends `amount` unshielded tokens from the contract to `recipientAddress`.
 */
export async function sendTokens(
  contract: any,
  amount: bigint,
  recipientAddress: string,
) {
  const tx = await contract.callTx.sendTokensToUser(amount, recipientAddress);
  console.log('Send tx:', tx.public.txId);
  return tx;
}

/**
 * Receives unshielded tokens back into the contract (inbound transfer).
 */
export async function receiveTokens(contract: any, amount: bigint) {
  const tx = await contract.callTx.receiveTokens(amount);
  console.log('Receive tx:', tx.public.txId);
  return tx;
}
