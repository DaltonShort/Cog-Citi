import DashboardSummary from './DashboardSummary';
import AccountCard from './AccountCard';
import TransactionCard from './TransactionCard';
import CardList from '../../../components/CardList';

const DashboardContent = ({
  currentUser,
  loading,
  totalBalance,
  accounts,
  transactions,
  onLogout,
  onAdminPanel,
}) => {
  if (loading) return <p>Loading dashboard data...</p>;

  const isAdmin = currentUser?.accountType === 'admin';

  return (
    <section>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2>Dashboard</h2>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          {isAdmin && onAdminPanel && (
            <button
              onClick={onAdminPanel}
              style={{
                padding: '0.4rem 0.8rem',
                fontSize: '0.9rem',
                background: '#f59e0b',
                color: '#fff',
                border: 'none',
                borderRadius: '0.3rem',
                cursor: 'pointer'
              }}
            >
              Admin Panel
            </button>
          )}
          <span style={{ marginRight: '1rem' }}>
            Welcome, <strong>{currentUser?.username}</strong>!
            {isAdmin && <span style={{ marginLeft: '0.5rem', color: '#1e3a8a', fontSize: '0.8rem' }}>(Admin)</span>}
          </span>
          <button onClick={onLogout} style={{ padding: '0.4rem 0.8rem', fontSize: '0.9rem' }}>
            Logout
          </button>
        </div>
      </div>
      <p>All values are from a static mock API.</p>

      {isAdmin && (
        <div className="card" style={{ background: '#f0f9ff', borderColor: '#0ea5e9', marginBottom: '1rem' }}>
          <p style={{ margin: 0, color: '#0c4a6e' }}>
            <strong>Admin Access:</strong> You have administrative privileges. Use the Admin Panel to manage users.
          </p>
        </div>
      )}

      <DashboardSummary
        totalBalance={totalBalance}
        accountsCount={accounts.length}
        transactionsCount={transactions.length}
      />

      <h3>Accounts</h3>
      <CardList
        items={accounts}
        renderItem={(account) => <AccountCard account={account} />}
      />

      <h3>Recent Transactions</h3>
      <CardList
        items={transactions}
        renderItem={(tx) => <TransactionCard transaction={tx} />}
      />
    </section>
  );
};

export default DashboardContent;
