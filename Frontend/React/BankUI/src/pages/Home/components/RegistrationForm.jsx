import { useState } from 'react';

const RegistrationForm = ({ onRegister }) => {
  const [form, setForm] = useState({
    username: '',
    password: '',
    confirmPassword: '',
    accountType: 'user'
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
    setSuccess('');
  };

  const validateForm = () => {
    if (form.username.length < 3) {
      return 'Username must be at least 3 characters long.';
    }

    if (form.password.length < 6) {
      return 'Password must be at least 6 characters long.';
    }

    if (form.password !== form.confirmPassword) {
      return 'Passwords do not match.';
    }

    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      setLoading(false);
      return;
    }

    try {
      const newUser = {
        username: form.username,
        password: form.password,
        accountType: form.accountType
      };

      await onRegister(newUser);
      setSuccess('Account created successfully! You can now log in.');
      setForm({
        username: '',
        password: '',
        confirmPassword: '',
        accountType: 'user'
      });
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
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
          placeholder="Choose a username"
          autoComplete="username"
          disabled={loading}
        />
      </label>

      <label>
        Account Type
        <select
          name="accountType"
          value={form.accountType}
          onChange={handleChange}
          style={{ width: '100%', padding: '0.5rem', border: '1px solid #cbd5e1', borderRadius: '0.45rem' }}
          disabled={loading}
        >
          <option value="user">Regular User</option>
          <option value="admin">Administrator</option>
        </select>
      </label>

      <label>
        Password
        <input
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          required
          placeholder="Create a password"
          autoComplete="new-password"
          disabled={loading}
        />
      </label>

      <label>
        Confirm Password
        <input
          name="confirmPassword"
          type="password"
          value={form.confirmPassword}
          onChange={handleChange}
          required
          placeholder="Confirm your password"
          autoComplete="new-password"
          disabled={loading}
        />
      </label>

      {error && <p style={{ color: '#dc2626', marginTop: '-0.5rem', marginBottom: '0.8rem' }}>{error}</p>}
      {success && <p style={{ color: '#0f766e', marginTop: '-0.5rem', marginBottom: '0.8rem' }}>{success}</p>}

      <button type="submit" disabled={loading}>
        {loading ? 'Creating Account...' : 'Create Account'}
      </button>

      <p style={{ fontSize: '0.8rem', color: '#666', marginTop: '1rem', textAlign: 'center' }}>
        Password must be at least 6 characters long.
        <br />
        Admin accounts have additional privileges.
      </p>
    </form>
  );
};

export default RegistrationForm;