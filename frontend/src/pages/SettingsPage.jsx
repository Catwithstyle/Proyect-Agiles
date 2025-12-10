import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { 
  MdArrowBack, 
  MdSave,
  MdNotifications,
  MdVolumeUp,
  MdWifi,
  MdStorage
} from 'react-icons/md';

const SettingsPage = ({ onBack }) => {
  const { user } = useAuth();
  const { theme, setTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  
  // Valores por defecto
  const defaultSettings = {
    notifications: {
      push: false,
      sound: true
    },
    audio: {
      defaultVolume: 50,
      maxVolume: 100,
      fadeTime: 5
    },
    system: {
      autoBackup: true
    },
    network: {
      autoReconnect: true,
      timeout: 30
    }
  };

  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem('app_settings');
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          notifications: {
            push: parsed.notifications?.push ?? defaultSettings.notifications.push,
            sound: parsed.notifications?.sound ?? defaultSettings.notifications.sound
          },
          audio: {
            defaultVolume: parsed.audio?.defaultVolume ?? defaultSettings.audio.defaultVolume,
            maxVolume: parsed.audio?.maxVolume ?? defaultSettings.audio.maxVolume,
            fadeTime: parsed.audio?.fadeTime ?? defaultSettings.audio.fadeTime
          },
          system: {
            autoBackup: parsed.system?.autoBackup ?? defaultSettings.system.autoBackup
          },
          network: {
            autoReconnect: parsed.network?.autoReconnect ?? defaultSettings.network.autoReconnect,
            timeout: parsed.network?.timeout ?? defaultSettings.network.timeout
          }
        };
      }
    } catch (e) {
      console.error('Error loading settings:', e);
    }
    return defaultSettings;
  });

  const [saved, setSaved] = useState(false);

  // No necesitamos este useEffect, el handleSave ya guarda todo

  const handleSettingChange = (category, key, value) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value
      }
    }));
  };

  const handleSave = () => {
    try {
      const fullSettings = {
        ...settings,
        system: {
          ...settings.system,
          autoBackup: settings.system?.autoBackup ?? true,
          theme: theme || 'dark',
          language: language || 'es'
        }
      };
      localStorage.setItem('app_settings', JSON.stringify(fullSettings));
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (e) {
      console.error('Error saving settings:', e);
    }
  };

  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
  };

  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage);
  };

  // Asegurar que los valores estén definidos
  if (!theme || !language || !t) {
    return <div style={{ padding: 24, color: 'var(--color-text-light)' }}>Cargando configuración...</div>;
  }

  return (
    <div className="settings-page-container">
      <div className="settings-header">
        <div className="settings-header-left">
          <h1 className="modal-title">{t('settings.title') || 'Configuración'}</h1>
          <p className="settings-subtitle">
            {t('settings.subtitle') || 'Personaliza las preferencias y ajustes del sistema'}
          </p>
        </div>
        <div className="settings-header-actions">
          {onBack && (
            <button className="settings-back-btn" onClick={onBack}>
              <MdArrowBack style={{ marginRight: 6 }} />
              {t('settings.back')}
            </button>
          )}
        </div>
      </div>

      <div className="settings-content">
        {/* Notificaciones */}
        <div className="settings-section">
          <div className="section-header">
            <MdNotifications className="section-icon" />
            <h2>{t('settings.notifications')}</h2>
          </div>
          <div className="settings-grid">
            <div className="setting-item">
              <div className="setting-info">
                <label>{t('settings.pushNotifications')}</label>
                <p>{t('settings.pushDesc')}</p>
              </div>
              <label className="toggle-switch-setting">
                <input
                  type="checkbox"
                  checked={settings.notifications.push}
                  onChange={(e) => handleSettingChange('notifications', 'push', e.target.checked)}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>

            <div className="setting-item">
              <div className="setting-info">
                <label>{t('settings.soundNotifications')}</label>
                <p>{t('settings.soundDesc')}</p>
              </div>
              <label className="toggle-switch-setting">
                <input
                  type="checkbox"
                  checked={settings.notifications.sound}
                  onChange={(e) => handleSettingChange('notifications', 'sound', e.target.checked)}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>
          </div>
        </div>

        {/* Audio */}
        <div className="settings-section">
          <div className="section-header">
            <MdVolumeUp className="section-icon" />
            <h2>{t('settings.audio')}</h2>
          </div>
          <div className="settings-grid">
            <div className="setting-item">
              <div className="setting-info">
                <label>{t('settings.defaultVolume')}</label>
                <p>{t('settings.defaultVolumeDesc')}</p>
              </div>
              <div className="setting-control">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={settings.audio.defaultVolume}
                  onChange={(e) => handleSettingChange('audio', 'defaultVolume', parseInt(e.target.value))}
                  className="volume-range"
                />
                <span className="setting-value">{settings.audio.defaultVolume}%</span>
              </div>
            </div>

            <div className="setting-item">
              <div className="setting-info">
                <label>{t('settings.maxVolume')}</label>
                <p>{t('settings.maxVolumeDesc')}</p>
              </div>
              <div className="setting-control">
                <input
                  type="range"
                  min="50"
                  max="100"
                  value={settings.audio.maxVolume}
                  onChange={(e) => handleSettingChange('audio', 'maxVolume', parseInt(e.target.value))}
                  className="volume-range"
                />
                <span className="setting-value">{settings.audio.maxVolume}%</span>
              </div>
            </div>

            <div className="setting-item">
              <div className="setting-info">
                <label>{t('settings.fadeTime')}</label>
                <p>{t('settings.fadeTimeDesc')}</p>
              </div>
              <div className="setting-control">
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={settings.audio.fadeTime}
                  onChange={(e) => handleSettingChange('audio', 'fadeTime', parseInt(e.target.value))}
                  className="volume-range"
                />
                <span className="setting-value">{settings.audio.fadeTime}s</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sistema */}
        <div className="settings-section">
          <div className="section-header">
            <MdStorage className="section-icon" />
            <h2>{t('settings.system')}</h2>
          </div>
          <div className="settings-grid">
            <div className="setting-item">
              <div className="setting-info">
                <label>{t('settings.autoBackup')}</label>
                <p>{t('settings.autoBackupDesc')}</p>
              </div>
              <label className="toggle-switch-setting">
                <input
                  type="checkbox"
                  checked={settings.system?.autoBackup ?? true}
                  onChange={(e) => handleSettingChange('system', 'autoBackup', e.target.checked)}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>

            <div className="setting-item">
              <div className="setting-info">
                <label>{t('settings.theme')}</label>
                <p>{t('settings.themeDesc')}</p>
              </div>
              <select
                className="settings-select"
                value={theme}
                onChange={(e) => handleThemeChange(e.target.value)}
              >
                <option value="dark">{t('settings.themeDark')}</option>
                <option value="light">{t('settings.themeLight')}</option>
              </select>
            </div>

            <div className="setting-item">
              <div className="setting-info">
                <label>{t('settings.language')}</label>
                <p>{t('settings.languageDesc')}</p>
              </div>
              <select
                className="settings-select"
                value={language}
                onChange={(e) => handleLanguageChange(e.target.value)}
              >
                <option value="es">Español</option>
                <option value="en">English</option>
                <option value="fr">Français</option>
              </select>
            </div>
          </div>
        </div>

        {/* Red */}
        <div className="settings-section">
          <div className="section-header">
            <MdWifi className="section-icon" />
            <h2>{t('settings.network')}</h2>
          </div>
          <div className="settings-grid">
            <div className="setting-item">
              <div className="setting-info">
                <label>{t('settings.autoReconnect')}</label>
                <p>{t('settings.autoReconnectDesc')}</p>
              </div>
              <label className="toggle-switch-setting">
                <input
                  type="checkbox"
                  checked={settings.network.autoReconnect}
                  onChange={(e) => handleSettingChange('network', 'autoReconnect', e.target.checked)}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>

            <div className="setting-item">
              <div className="setting-info">
                <label>{t('settings.timeout')}</label>
                <p>{t('settings.timeoutDesc')}</p>
              </div>
              <div className="setting-control">
                <input
                  type="number"
                  min="5"
                  max="120"
                  value={settings.network.timeout}
                  onChange={(e) => handleSettingChange('network', 'timeout', parseInt(e.target.value))}
                  className="settings-input"
                />
                <span className="setting-unit">{t('settings.seg')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Botón de guardar */}
        <div className="settings-footer">
          <button 
            className={`settings-save-btn ${saved ? 'saved' : ''}`}
            onClick={handleSave}
          >
            <MdSave style={{ marginRight: 8 }} />
            {saved ? t('settings.saved') : t('settings.save')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;

