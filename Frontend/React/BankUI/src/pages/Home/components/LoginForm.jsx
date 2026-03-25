import { useState } from 'react';

const LoginForm = ({ users, onLogin }) => {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Find user by username
    const user = users.find(u => u.username.toLowerCase() === form.username.toLowerCase());

    if (!user) {
      setError('Username not found. Please check your username or create a new account.');
      return;
    }

    if (user.password !== form.password) {
      setError('Incorrect password. Please try again.');
      return;
    }

    // Login successful
    onLogin(user);
    setForm({ username: '', password: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="card" style={{ maxWidth: '400px', margin: '0 auto' }}>
      <label>
        Username
        <input
          name="username"
          type="text"
          value={form.username}
          onChange={handleChange}
          required
          placeholder="Enter username"
          autoComplete="username"
        />
      </label>
      <label>
        Password
        <input
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          required
          placeholder="Enter password"
          autoComplete="current-password"
        />
      </label>
      {error && <p style={{ color: '#dc2626', marginTop: '-0.5rem', marginBottom: '0.8rem' }}>{error}</p>}
      <button type="submit">Login</button>
    </form>
  );
};

export default LoginForm;
