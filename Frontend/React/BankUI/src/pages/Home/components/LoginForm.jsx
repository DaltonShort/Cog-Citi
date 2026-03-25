import { useState } from 'react';

const LoginForm = ({ onLogin, onLoginError }) => {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Hardcoded test credentials
    const validUsername = 'Dalton';
    const validPassword = '123';

    if (form.username === validUsername && form.password === validPassword) {
      onLogin(form.username);
      setForm({ username: '', password: '' });
    } else {
      setError('Invalid username or password. Try: Dalton / 123');
      onLoginError && onLoginError();
    }
  };

  return (
    <section>
      <h2>Login</h2>
      <p>Please login to access your banking dashboard.</p>
      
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
          />
        </label>
        {error && <p style={{ color: '#dc2626', marginTop: '-0.5rem', marginBottom: '0.8rem' }}>{error}</p>}
        <button type="submit">Login</button>
      </form>

      <p style={{ textAlign: 'center', fontSize: '0.85rem', color: '#666' }}>
        Test credentials: Username <strong>Dalton</strong>, Password <strong>123</strong>
      </p>
    </section>
  );
};

export default LoginForm;
