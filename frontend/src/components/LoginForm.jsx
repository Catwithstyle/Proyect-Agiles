import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { FaUser, FaLock, FaSignInAlt } from 'react-icons/fa';

const LoginForm = () => {
  const { setAuth } = useAuth();
  const { t } = useLanguage();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin') {
      setAuth('local-admin-token', { id: '1', username: 'admin' });
      return;
    }
    if (username === 'barka' && password === '123') {
      setAuth('local-barka-token', { id: '2', username: 'barka' });
      return;
    }
    setError(t('login.invalidCredentials'));
  };

  return (
    <form onSubmit={submit} className="login-form" aria-label="login form">
      <div className="login-field">
        <label htmlFor="username">
          <FaUser style={{ marginRight: 8 }} /> {t('login.username')}
        </label>
        <input
          id="username"
          className="login-input"
          placeholder={t('login.usernamePlaceholder')}
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </div>
      <div className="login-field">
        <label htmlFor="password">
          <FaLock style={{ marginRight: 8 }} /> {t('login.password')}
        </label>
        <input
          id="password"
          type="password"
          className="login-input"
          placeholder={t('login.passwordPlaceholder')}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      {error && <div className="form-error">{error}</div>}
      <div className="login-actions">
        <button className="login-button" type="submit">
          <FaSignInAlt style={{ marginRight: 8 }} />
          {t('login.enter')}
        </button>
      </div>
    </form>
  );
};

export default LoginForm;

