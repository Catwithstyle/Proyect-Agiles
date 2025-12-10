import React from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { MdPerson, MdLogout, MdCheckCircle } from 'react-icons/md';

const BarkaWelcome = () => {
  const { user, logout } = useAuth();
  const { t } = useLanguage();

  return (
    <div className="welcome-container-enhanced">
      <div className="welcome-background-decoration"></div>
      <div className="welcome-content-wrapper">
        <div className="welcome-card-main">
          <div className="welcome-header-visual">
            <div className="welcome-icon-circle user-icon-circle">
              <MdPerson className="welcome-main-icon" />
            </div>
            <h1 className="modal-title">{t('barka.welcome').replace('{username}', user?.username || '')}</h1>
            <div className="success-badge">
              <MdCheckCircle style={{ marginRight: 6 }} />
              {t('barka.sessionOk')}
            </div>
          </div>

          <div className="user-info-section">
            <div className="info-card">
              <h3>{t('barka.profile')}</h3>
              <p>{t('barka.username')}: <strong>{user?.username}</strong></p>
              <p>{t('barka.role')}</p>
            </div>
          </div>

          <div className="welcome-footer-actions">
            <button className="login-button logout-button" onClick={logout}>
              <MdLogout style={{ marginRight: 8 }} />
              {t('barka.logout')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BarkaWelcome;

