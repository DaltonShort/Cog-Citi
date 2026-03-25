import { useEffect, useMemo, useState } from 'react';
import { getAccounts, getTransactions } from '../services/apiService';
import CardList from '../components/CardList';

const AccountStatus = ({ status }) => (
  <span className={`status-badge ${status === 'active' ? 'active' : 'closed'}`}>
    {status}
  </span>
);

const Home = () => {
  const [accounts, setAccounts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    Promise.all([getAccounts(), getTransactions()])
      .then(([fetchedAccounts, fetchedTransactions]) => {
        if (!mounted) return;
        setAccounts(fetchedAccounts);
        setTransactions(fetchedTransactions);
      })
      .finally(() => mounted && setLoading(false));

    return () => {
      mounted = false;
    };
  }, []);

  const totalBalance = useMemo(
    () => accounts.reduce((sum, account) => sum + account.balance, 0),
    [accounts]
  );

  if (loading) return <p>Loading data...</p>;

  return (
    <section>
      <h2>Dashboard</h2>
      <p>All values are from a static mock API.</p>

      <div className="card-list">
        <div className="card">
          <h3>Total Balance</h3>
          <p>${totalBalance.toFixed(2)}</p>
        </div>
        <div className="card">
          <h3>Accounts</h3>
          <p>{accounts.length}</p>
        </div>
        <div className="card">
          <h3>Transactions</h3>
          <p>{transactions.length}</p>
        </div>
      </div>

      <h3>Accounts</h3>
      <CardList
        items={accounts}
        renderItem={(account) => (
          <>
            <p>Type: {account.type}</p>
            <p>Balance: ${account.balance.toFixed(2)}</p>
            <AccountStatus status={account.status} />
          </>
        )}
      />

      <h3>Recent Transactions</h3>
      <CardList
        items={transactions}
        renderItem={(tx) => (
          <>
            <p>{tx.date}</p>
            <p>{tx.description}</p>
            <p style={{ color: tx.amount < 0 ? '#dc2626' : '#16a34a' }}>
              ${tx.amount.toFixed(2)}
            </p>
          </>
        )}
      />
    </section>
  );
};

export default Home;
