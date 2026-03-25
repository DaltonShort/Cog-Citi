import { useEffect, useMemo, useState } from 'react';
import { getAccounts, getTransactions } from '../../services/apiService';
import AuthContainer from './components/AuthContainer';
import DashboardContent from './components/DashboardContent';

const Home = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null); // Will store user object
  const [accounts, setAccounts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);

  // User management state - in production, this would be in a context or backend
  const [users, setUsers] = useState([
    {
      id: 1,
      username: 'Dalton',
      password: '123',
      accountType: 'admin',
      createdAt: new Date().toISOString()
    }
  ]);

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

  const handleLogin = (user) => {
    setCurrentUser(user);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setAccounts([]);
    setTransactions([]);
  };

  const handleRegister = (newUser) => {
    // Check if username already exists
    const existingUser = users.find(u => u.username.toLowerCase() === newUser.username.toLowerCase());
    if (existingUser) {
      throw new Error('Username already exists');
    }

    // Create new user
    const user = {
      id: users.length + 1,
      ...newUser,
      createdAt: new Date().toISOString()
    };

    setUsers(prev => [...prev, user]);
    return user;
  };

  // Show auth forms if not logged in
  if (!isLoggedIn) {
    return (
      <AuthContainer
        users={users}
        onLogin={handleLogin}
        onRegister={handleRegister}
      />
    );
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
