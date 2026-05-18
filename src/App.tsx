import React, { useState } from 'react';

// ============================================================================
// Types
// ============================================================================

interface WalletState {
  address: string;
  unshieldedBalance: bigint;
  isConnected: boolean;
}

interface TokenOperation {
  type: 'mint' | 'send' | 'receive';
  status: 'idle' | 'pending' | 'success' | 'error';
  txId?: string;
  error?: string;
}

// ============================================================================
// App Component
// ============================================================================

function App() {
  const [wallet, setWallet] = useState<WalletState>({
    address: '',
    unshieldedBalance: 0n,
    isConnected: false,
  });
  const [mintAmount, setMintAmount] = useState<string>('100');
  const [sendAmount, setSendAmount] = useState<string>('10');
  const [recipient, setRecipient] = useState<string>('');
  const [operation, setOperation] = useState<TokenOperation>({
    type: 'mint',
    status: 'idle',
  });

  // ── Wallet ────────────────────────────────────────────────────────────────

  const connectWallet = async () => {
    setOperation({ type: 'mint', status: 'pending' });
    try {
      // In a production dApp this would call:
      //   const laceApi = await window.midnight?.enable();
      //   const addr = await laceApi.getAddresses();

      const mockAddress = `mn_addr_${crypto.randomUUID().slice(0, 8)}`;

      setWallet({
        address: mockAddress,
        unshieldedBalance: 0n,
        isConnected: true,
      });
      setOperation({ type: 'mint', status: 'success' });
    } catch (err) {
      setOperation({
        type: 'mint',
        status: 'error',
        error: 'Failed to connect wallet. Make sure Lace wallet is installed.',
      });
    }
  };

  const disconnectWallet = () => {
    setWallet({ address: '', unshieldedBalance: 0n, isConnected: false });
    setOperation({ type: 'mint', status: 'idle' });
  };

  // ── Mint ──────────────────────────────────────────────────────────────────

  const handleMint = async () => {
    setOperation({ type: 'mint', status: 'pending' });
    try {
      const amount = BigInt(mintAmount);
      const txId = `tx_mint_${crypto.randomUUID().slice(0, 8)}`;

      setWallet((prev) => ({
        ...prev,
        unshieldedBalance: prev.unshieldedBalance + amount,
      }));
      setOperation({ type: 'mint', status: 'success', txId });
    } catch (err) {
      setOperation({
        type: 'mint',
        status: 'error',
        error: String(err),
      });
    }
  };

  // ── Send ──────────────────────────────────────────────────────────────────

  const handleSend = async () => {
    if (!recipient.trim()) {
      setOperation({
        type: 'send',
        status: 'error',
        error: 'Please enter a recipient address.',
      });
      return;
    }
    setOperation({ type: 'send', status: 'pending' });
    try {
      const amount = BigInt(sendAmount);

      if (amount > wallet.unshieldedBalance) {
        throw new Error('Insufficient balance');
      }

      const txId = `tx_send_${crypto.randomUUID().slice(0, 8)}`;

      setWallet((prev) => ({
        ...prev,
        unshieldedBalance: prev.unshieldedBalance - amount,
      }));
      setOperation({ type: 'send', status: 'success', txId });
    } catch (err) {
      setOperation({
        type: 'send',
        status: 'error',
        error: String(err),
      });
    }
  };

  // ── Receive ───────────────────────────────────────────────────────────────

  const handleReceive = async () => {
    setOperation({ type: 'receive', status: 'pending' });
    try {
      // In production this awaits contract.callTx.receiveTokens(amount)
      const txId = `tx_recv_${crypto.randomUUID().slice(0, 8)}`;
      setOperation({ type: 'receive', status: 'success', txId });
    } catch (err) {
      setOperation({
        type: 'receive',
        status: 'error',
        error: String(err),
      });
    }
  };

  // ── Render ────────────────────────────────────────────────────────────────

  const isDisabled = !wallet.isConnected;

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>🪙 Unshielded Token dApp</h1>
        <p style={styles.subtitle}>A Midnight blockchain tutorial</p>
      </header>

      {/* ───── Wallet ───── */}
      <section style={styles.card}>
        <div style={styles.cardHeader}>
          <h2 style={styles.cardTitle}>🔌 Wallet Connection</h2>
          {wallet.isConnected && (
            <button onClick={disconnectWallet} style={styles.smallButton}>
              Disconnect
            </button>
          )}
        </div>
        {!wallet.isConnected ? (
          <button onClick={connectWallet} style={styles.button}>
            Connect Wallet
          </button>
        ) : (
          <div>
            <p style={styles.infoLine}>
              <strong>Address:</strong>{' '}
              <code style={styles.code}>{wallet.address}</code>
            </p>
            <p style={styles.infoLine}>
              <strong>Balance:</strong>{' '}
              <span style={styles.balance}>
                {wallet.unshieldedBalance.toString()} tokens
              </span>
            </p>
          </div>
        )}
      </section>

      {/* ───── Mint ───── */}
      <section style={styles.card}>
        <h2 style={styles.cardTitle}>🪄 Mint Tokens</h2>
        <p style={styles.desc}>
          Create new unshielded tokens and deposit them into your contract.
        </p>
        <div style={styles.inputRow}>
          <input
            type="number"
            min="1"
            value={mintAmount}
            onChange={(e) => setMintAmount(e.target.value)}
            style={styles.input}
            disabled={isDisabled}
            placeholder="Amount"
          />
          <button
            onClick={handleMint}
            style={styles.button}
            disabled={isDisabled}
          >
            Mint
          </button>
        </div>
      </section>

      {/* ───── Send ───── */}
      <section style={styles.card}>
        <h2 style={styles.cardTitle}>📤 Send Tokens</h2>
        <p style={styles.desc}>
          Transfer unshielded tokens to another Midnight address.
        </p>
        <div style={styles.inputRow}>
          <input
            type="number"
            min="1"
            value={sendAmount}
            onChange={(e) => setSendAmount(e.target.value)}
            style={{ ...styles.input, width: '120px' }}
            disabled={isDisabled}
            placeholder="Amount"
          />
          <input
            type="text"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            style={{ ...styles.input, width: '280px' }}
            disabled={isDisabled}
            placeholder="Recipient Midnight address"
          />
          <button
            onClick={handleSend}
            style={styles.button}
            disabled={isDisabled}
          >
            Send
          </button>
        </div>
      </section>

      {/* ───── Receive ───── */}
      <section style={styles.card}>
        <h2 style={styles.cardTitle}>📥 Receive Tokens</h2>
        <p style={styles.desc}>
          Receive unshielded tokens into your contract. Share your address below
          with the sender.
        </p>
        {wallet.isConnected && (
          <div>
            <p style={styles.infoLine}>
              <strong>Your receive address:</strong>{' '}
              <code style={styles.code}>{wallet.address}</code>
            </p>
            <button onClick={handleReceive} style={styles.button}>
              Refresh Balance
            </button>
          </div>
        )}
        {!wallet.isConnected && (
          <p style={styles.muted}>Connect wallet to see your receive address.</p>
        )}
      </section>

      {/* ───── Status ───── */}
      {operation.status !== 'idle' && (
        <section style={styles.card}>
          <h2 style={styles.cardTitle}>
            {operation.status === 'pending'
              ? '⏳'
              : operation.status === 'success'
                ? '✅'
                : '❌'}{' '}
            Transaction Status
          </h2>
          <p style={styles.infoLine}>
            <strong>Type:</strong> {operation.type}
          </p>
          <p style={styles.infoLine}>
            <strong>Status:</strong>{' '}
            <span
              style={{
                color:
                  operation.status === 'success'
                    ? '#22c55e'
                    : operation.status === 'error'
                      ? '#ef4444'
                      : '#f59e0b',
              }}
            >
              {operation.status.toUpperCase()}
            </span>
          </p>
          {operation.txId && (
            <p style={styles.infoLine}>
              <strong>TxID:</strong>{' '}
              <code style={styles.code}>{operation.txId}</code>
            </p>
          )}
          {operation.error && (
            <p style={{ color: '#ef4444', marginTop: 8 }}>
              ⚠️ {operation.error}
            </p>
          )}
        </section>
      )}

      {/* ───── Info ───── */}
      <section style={styles.card}>
        <h2 style={styles.cardTitle}>📖 Unshielded vs Shielded Tokens</h2>
        <div style={styles.infoGrid}>
          <div style={styles.infoBox}>
            <h3 style={{ color: '#0ea5e9', marginBottom: 8 }}>🔓 Unshielded</h3>
            <p style={styles.infoBoxText}>
              Balances and transactions are <strong>visible</strong> on the
              public ledger.
            </p>
            <p style={styles.infoBoxText}>Best for:</p>
            <ul style={styles.infoBoxList}>
              <li>Public treasuries</li>
              <li>Auditable compliance</li>
              <li>Getting started with Midnight</li>
            </ul>
          </div>
          <div style={styles.infoBox}>
            <h3 style={{ color: '#a855f7', marginBottom: 8 }}>🔒 Shielded</h3>
            <p style={styles.infoBoxText}>
              Balances and transactions are <strong>hidden</strong> via
              zero-knowledge proofs.
            </p>
            <p style={styles.infoBoxText}>Best for:</p>
            <ul style={styles.infoBoxList}>
              <li>Salary payments</li>
              <li>Business confidentiality</li>
              <li>Competitive information</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ───── Footer ───── */}
      <footer style={styles.footer}>
        <p>
          Built on{' '}
          <a
            href="https://midnight.network"
            target="_blank"
            rel="noopener noreferrer"
            style={styles.link}
          >
            Midnight Network
          </a>{' '}
          —{' '}
          <a
            href="https://docs.midnight.network"
            target="_blank"
            rel="noopener noreferrer"
            style={styles.link}
          >
            Docs
          </a>
        </p>
        <p style={{ fontSize: 12, color: '#94a3b8', marginTop: 4 }}>
          #MidnightforDevs
        </p>
      </footer>
    </div>
  );
}

// ============================================================================
// Styles
// ============================================================================

const styles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: 800,
    margin: '0 auto',
    padding: '24px 20px 48px',
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    backgroundColor: '#0f172a',
    minHeight: '100vh',
    color: '#e2e8f0',
  },
  header: {
    textAlign: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    color: '#f8fafc',
    margin: 0,
  },
  subtitle: {
    color: '#94a3b8',
    marginTop: 8,
    fontSize: 16,
  },
  card: {
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    border: '1px solid #334155',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 18,
    color: '#f1f5f9',
    margin: '0 0 8px 0',
  },
  desc: {
    color: '#94a3b8',
    fontSize: 14,
    marginBottom: 12,
  },
  inputRow: {
    display: 'flex',
    gap: 8,
    flexWrap: 'wrap' as const,
    alignItems: 'center',
  },
  input: {
    padding: '10px 14px',
    border: '1px solid #475569',
    borderRadius: 8,
    fontSize: 14,
    backgroundColor: '#0f172a',
    color: '#e2e8f0',
    outline: 'none',
    width: 200,
    boxSizing: 'border-box' as const,
  },
  button: {
    backgroundColor: '#3b82f6',
    color: 'white',
    border: 'none',
    padding: '10px 24px',
    borderRadius: 8,
    cursor: 'pointer',
    fontSize: 14,
    fontWeight: 600,
    transition: 'background-color 0.2s',
  },
  smallButton: {
    backgroundColor: '#475569',
    color: '#e2e8f0',
    border: 'none',
    padding: '6px 14px',
    borderRadius: 6,
    cursor: 'pointer',
    fontSize: 12,
  },
  infoLine: {
    margin: '6px 0',
    fontSize: 14,
    lineHeight: 1.6,
  },
  code: {
    backgroundColor: '#0f172a',
    padding: '2px 6px',
    borderRadius: 4,
    fontSize: 13,
    color: '#a5b4fc',
    wordBreak: 'break-all' as const,
  },
  balance: {
    color: '#22c55e',
    fontWeight: 700,
    fontSize: 16,
  },
  muted: {
    color: '#64748b',
    fontSize: 14,
    fontStyle: 'italic',
  },
  infoGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 16,
    marginTop: 8,
  },
  infoBox: {
    backgroundColor: '#0f172a',
    borderRadius: 8,
    padding: 14,
    border: '1px solid #334155',
  },
  infoBoxText: {
    fontSize: 13,
    color: '#cbd5e1',
    margin: '4px 0',
    lineHeight: 1.5,
  },
  infoBoxList: {
    fontSize: 13,
    color: '#94a3b8',
    paddingLeft: 20,
    margin: '6px 0 0',
    lineHeight: 1.8,
  },
  footer: {
    textAlign: 'center',
    marginTop: 40,
    color: '#64748b',
    fontSize: 14,
  },
  link: {
    color: '#60a5fa',
    textDecoration: 'none',
  },
};

export default App;
