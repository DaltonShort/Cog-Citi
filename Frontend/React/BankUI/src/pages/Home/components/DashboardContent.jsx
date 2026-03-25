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
}) => {
  if (loading) return <p>Loading dashboard data...</p>;

  return (
    <section>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2>Dashboard</h2>
        <div>
          <span style={{ marginRight: '1rem' }}>Welcome, <strong>{currentUser}</strong>!</span>
          <button onClick={onLogout} style={{ padding: '0.4rem 0.8rem', fontSize: '0.9rem' }}>
            Logout
          </button>
        </div>
      </div>
      <p>All values are from a static mock API.</p>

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
