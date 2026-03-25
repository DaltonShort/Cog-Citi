import { useEffect, useMemo, useState } from 'react';
import { getAccounts, getTransactions } from '../../services/apiService';
import LoginForm from './components/LoginForm';
import DashboardContent from './components/DashboardContent';

const Home = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState('');
  const [accounts, setAccounts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load dashboard data only after login
  useEffect(() => {
    if (!isLoggedIn) return;

    let mounted = true;
    setLoading(true);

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
  }, [isLoggedIn]);

  const totalBalance = useMemo(
    () => accounts.reduce((sum, account) => sum + account.balance, 0),
    [accounts]
  );

  const handleLogin = (username) => {
    setCurrentUser(username);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser('');
    setAccounts([]);
    setTransactions([]);
  };

  // Show login form if not logged in
  if (!isLoggedIn) {
    return <LoginForm onLogin={handleLogin} />;
  }

  // Show dashboard if logged in
  return (
    <DashboardContent 
      currentUser={currentUser}
      loading={loading}
      totalBalance={totalBalance}
      accounts={accounts}
      transactions={transactions}
      onLogout={handleLogout}
    />
  );
};

export default Home;
