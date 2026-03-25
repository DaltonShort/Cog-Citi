import { useEffect, useMemo, useState } from 'react';
import { getAccounts, getTransactions } from '../../services/apiService';
import { authAPI, userAPI } from '../../services/authService';
import AuthContainer from './components/AuthContainer';
import DashboardContent from './components/DashboardContent';
import AdminPanel from './components/AdminPanel';

const Home = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [accounts, setAccounts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);

  // Check for existing authentication on mount
  useEffect(() => {
    const checkAuth = () => {
      if (authAPI.isAuthenticated()) {
        // In a real app, you'd validate the token with the server
        // For now, we'll assume it's valid if it exists
        setIsLoggedIn(true);
        // Note: In production, you'd decode the JWT to get user info
        // For this demo, we'll load data and assume user is authenticated
      }
    };

    checkAuth();
  }, []);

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

  const handleLogin = async (credentials) => {
    try {
      const response = await authAPI.login(credentials);
      setCurrentUser(response.user);
      setIsLoggedIn(true);
    } catch (error) {
      throw error; // Re-throw to be handled by the form
    }
  };

  const handleLogout = () => {
    authAPI.logout();
    setIsLoggedIn(false);
    setCurrentUser(null);
    setAccounts([]);
    setTransactions([]);
    setShowAdminPanel(false);
  };

  const handleRegister = async (userData) => {
    try {
      await authAPI.register(userData);
    } catch (error) {
      throw error; // Re-throw to be handled by the form
    }
  };

  const toggleAdminPanel = () => {
    setShowAdminPanel(!showAdminPanel);
  };

  // Show auth forms if not logged in
  if (!isLoggedIn) {
    return (
      <AuthContainer
        onLogin={handleLogin}
        onRegister={handleRegister}
      />
    );
  }

  // Show admin panel if admin user has it open
  if (showAdminPanel && currentUser?.accountType === 'admin') {
    return (
      <AdminPanel
        currentUser={currentUser}
        onBack={() => setShowAdminPanel(false)}
        onLogout={handleLogout}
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
      onAdminPanel={currentUser?.accountType === 'admin' ? toggleAdminPanel : null}
    />
  );
};

export default Home;
