import { useState } from 'react';
import LoginForm from './LoginForm';
import RegistrationForm from './RegistrationForm';

const AuthContainer = ({ users, onLogin, onRegister }) => {
  const [isLoginMode, setIsLoginMode] = useState(true);

  const handleLoginSuccess = (user) => {
    onLogin(user);
  };

  const handleRegistrationSuccess = (user) => {
    onRegister(user);
    // Switch to login mode after successful registration
    setIsLoginMode(true);
  };

  return (
    <section>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h2>{isLoginMode ? 'Login' : 'Create Account'}</h2>
        <p>
          {isLoginMode
            ? 'Please login to access your banking dashboard.'
            : 'Create a new account to get started.'
          }
        </p>
      </div>

      {isLoginMode ? (
        <LoginForm
          users={users}
          onLogin={handleLoginSuccess}
        />
      ) : (
        <RegistrationForm
          onRegister={handleRegistrationSuccess}
        />
      )}

      <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
        <button
          onClick={() => setIsLoginMode(!isLoginMode)}
          style={{
            background: 'none',
            border: 'none',
            color: '#1e3a8a',
            textDecoration: 'underline',
            cursor: 'pointer',
            fontSize: '0.9rem'
          }}
        >
          {isLoginMode ? 'New User? Create an account' : 'Already have an account? Sign in'}
        </button>
      </div>
    </section>
  );
};

export default AuthContainer;