export interface WalletState {
  address: string;
  unshieldedBalance: bigint;
  isConnected: boolean;
}

export interface TokenOperation {
  type: 'mint' | 'send' | 'receive';
  status: 'idle' | 'pending' | 'success' | 'error';
  txId?: string;
  error?: string;
}

export interface ContractConfig {
  networkId: string;
  indexerUrl: string;
  indexerWsUrl: string;
  nodeUrl: string;
  proofServerUrl: string;
}

export const DEFAULT_CONFIG: ContractConfig = {
  networkId: 'preprod',
  indexerUrl: 'https://indexer.preprod.midnight.network/api/v4/graphql',
  indexerWsUrl: 'wss://indexer.preprod.midnight.network/api/v4/graphql/ws',
  nodeUrl: 'https://rpc.preprod.midnight.network',
  proofServerUrl: 'http://127.0.0.1:6300',
};
