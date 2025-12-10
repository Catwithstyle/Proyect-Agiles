import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import TecnicoDashboard from './TecnicoDashboard.jsx';
import DashboardPage from './DashboardPage.jsx';
import SettingsPage from './SettingsPage.jsx';
import { 
  MdAdminPanelSettings, 
  MdEngineering, 
  MdMusicNote, 
  MdLogout,
  MdDashboard,
  MdSettings
} from 'react-icons/md';

const AdminWelcome = ({ onOpenSound }) => {
  const { user, logout } = useAuth();
  const { t } = useLanguage();
  const [showTecnico, setShowTecnico] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  if (showTecnico) {
    return (
      <TecnicoDashboard
        onBack={() => setShowTecnico(false)}
        onOpenSound={onOpenSound}
      />
    );
  }

  if (showDashboard) {
    return (
      <DashboardPage
        onBack={() => setShowDashboard(false)}
      />
    );
  }

  if (showSettings) {
    return (
      <SettingsPage
        onBack={() => setShowSettings(false)}
      />
    );
  }

  return (
    <div className="welcome-container-enhanced">
      <div className="welcome-background-decoration"></div>
      <div className="welcome-content-wrapper">
        <div className="welcome-card-main">
          <div className="welcome-header-visual">
            <div className="welcome-icon-circle">
              <MdAdminPanelSettings className="welcome-main-icon" />
            </div>
            <h1 className="modal-title">{t('admin.welcome')}</h1>
            <p className="welcome-subtitle">
              {t('admin.loggedAs')} <strong>{user?.username}</strong>
            </p>
          </div>

          <div className="welcome-actions-grid">
            {user?.username === 'admin' && (
              <button 
                className="welcome-action-card tecnico-card" 
                onClick={() => setShowTecnico(true)}
              >
                <div className="action-card-icon">
                  <MdEngineering />
                </div>
                <div className="action-card-content">
                  <h3>{t('admin.tecnico')}</h3>
                  <p>{t('admin.tecnicoDesc')}</p>
                </div>
              </button>
            )}
            
            <button 
              className="welcome-action-card sound-card" 
              onClick={onOpenSound}
            >
              <div className="action-card-icon">
                <MdMusicNote />
              </div>
              <div className="action-card-content">
                <h3>{t('admin.sound')}</h3>
                <p>{t('admin.soundDesc')}</p>
              </div>
            </button>

            <button 
              className="welcome-action-card dashboard-card"
              onClick={() => setShowDashboard(true)}
            >
              <div className="action-card-icon">
                <MdDashboard />
              </div>
              <div className="action-card-content">
                <h3>{t('admin.dashboard')}</h3>
                <p>{t('admin.dashboardDesc')}</p>
              </div>
            </button>

            <button 
              className="welcome-action-card settings-card"
              onClick={() => setShowSettings(true)}
            >
              <div className="action-card-icon">
                <MdSettings />
              </div>
              <div className="action-card-content">
                <h3>{t('admin.settings')}</h3>
                <p>{t('admin.settingsDesc')}</p>
              </div>
            </button>
          </div>

          <div className="welcome-footer-actions">
            <button className="login-button logout-button" onClick={logout}>
              <MdLogout style={{ marginRight: 8 }} />
              {t('admin.logout')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminWelcome;

