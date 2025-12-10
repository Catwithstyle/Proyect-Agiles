import React from 'react';
import LoginForm from '../components/LoginForm.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { MdSpeakerGroup, MdSettings, MdDashboard } from 'react-icons/md';

const LoginPage = () => {
  const { t } = useLanguage();

  return (
    <div className="login-page-container">
      <div className="login-background-pattern"></div>
      <div className="login-content-wrapper">
        <div className="login-card-enhanced">
          <div className="login-header-section">
            <div className="login-icon-wrapper">
              <MdSpeakerGroup className="login-main-icon" />
            </div>
            <h2 className="modal-title">{t('login.title')}</h2>
            <p className="login-subtitle">{t('login.subtitle')}</p>
          </div>
          <div className="login-features">
            <div className="login-feature-item">
              <MdDashboard />
              <span>{t('login.feature1')}</span>
            </div>
            <div className="login-feature-item">
              <MdSettings />
              <span>{t('login.feature2')}</span>
            </div>
            <div className="login-feature-item">
              <MdSpeakerGroup />
              <span>{t('login.feature3')}</span>
            </div>
          </div>
          <div style={{ marginTop: 24 }}>
            <LoginForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

