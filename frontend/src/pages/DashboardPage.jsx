import React, { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { 
  MdArrowBack, 
  MdSpeakerGroup, 
  MdTrendingUp,
  MdDevices,
  MdMusicNote,
  MdCheckCircle,
  MdWarning,
  MdError
} from 'react-icons/md';
import { FaMicrochip, FaSignal } from 'react-icons/fa';

const DashboardPage = ({ onBack }) => {
  const { user } = useAuth();
  const { t } = useLanguage();
  
  const [zones, setZones] = useState([]);
  const [devices, setDevices] = useState([]);
  const [recentActivity, setRecentActivity] = useState([]);

  // Cargar datos reales
  useEffect(() => {
    const loadData = () => {
      // Cargar zonas desde localStorage
      try {
        const zonesData = localStorage.getItem('soundzone_zones_data');
        if (zonesData) {
          const parsed = JSON.parse(zonesData);
          setZones(parsed || []);
        } else {
          // Datos por defecto
          setZones([
            { id: 'R1', name: 'R1', volume: 65, isActive: true },
            { id: 'R2', name: 'R2', volume: 45, isActive: true },
            { id: 'R3', name: 'R3', volume: 80, isActive: false },
            { id: 'R4', name: 'R4', volume: 50, isActive: false },
            { id: 'R5', name: 'R5', volume: 70, isActive: false },
            { id: 'R6', name: 'R6', volume: 30, isActive: false }
          ]);
        }
      } catch (e) {
        console.error('Error loading zones:', e);
      }

      // Cargar actividad reciente
      try {
        const activityData = localStorage.getItem('dashboard_activity');
        if (activityData) {
          setRecentActivity(JSON.parse(activityData));
        }
      } catch (e) {
        console.error('Error loading activity:', e);
      }
    };

    loadData();
    
    // Escuchar cambios en localStorage
    const handleStorageChange = (e) => {
      if (e.key === 'soundzone_zones_data') {
        try {
          const parsed = JSON.parse(e.newValue || '[]');
          setZones(parsed);
        } catch (err) {
          console.error('Error parsing zones:', err);
        }
      }
      if (e.key === 'dashboard_activity') {
        try {
          const parsed = JSON.parse(e.newValue || '[]');
          setRecentActivity(parsed);
        } catch (err) {
          console.error('Error parsing activity:', err);
        }
      }
    };

    // Escuchar evento personalizado de SoundApp
    const handleZonesUpdated = (e) => {
      setZones(e.detail);
      // Recargar actividad
      const activityData = localStorage.getItem('dashboard_activity');
      if (activityData) {
        setRecentActivity(JSON.parse(activityData));
      }
    };

    const handleActivityUpdated = () => {
      const activityData = localStorage.getItem('dashboard_activity');
      if (activityData) {
        const parsed = JSON.parse(activityData);
        const updated = parsed.map(activity => ({
          ...activity,
          time: formatTimeAgo(new Date(activity.timestamp))
        }));
        setRecentActivity(updated);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('zonesUpdated', handleZonesUpdated);
    window.addEventListener('activityUpdated', handleActivityUpdated);
    
    // Polling para detectar cambios locales
    const interval = setInterval(() => {
      try {
        const zonesData = localStorage.getItem('soundzone_zones_data');
        if (zonesData) {
          const parsed = JSON.parse(zonesData);
          setZones(prev => {
            // Detectar cambios y agregar a actividad
            if (JSON.stringify(prev) !== JSON.stringify(parsed)) {
              detectAndLogChanges(prev, parsed);
              return parsed;
            }
            return prev;
          });
        }

        // Cargar actividad actualizada
        const activityData = localStorage.getItem('dashboard_activity');
        if (activityData) {
          const parsed = JSON.parse(activityData);
          // Actualizar tiempos
          const updated = parsed.map(activity => ({
            ...activity,
            time: formatTimeAgo(new Date(activity.timestamp))
          }));
          setRecentActivity(updated);
        }
      } catch (e) {
        console.error('Error in polling:', e);
      }
    }, 2000);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('zonesUpdated', handleZonesUpdated);
      window.removeEventListener('activityUpdated', handleActivityUpdated);
      clearInterval(interval);
    };
  }, []);

  // Detectar dispositivos de TecnicoDashboard
  useEffect(() => {
    // Simulación de dispositivos basada en los datos del TecnicoDashboard
    const initialDevices = [
      { id: 'd1', name: 'Sala 1 - RaspberryPi', status: 'online', location: 'Sala 1', cpu: 32 },
      { id: 'd2', name: 'Sala 1 - Bocina A', status: 'online', location: 'Sala 1', cpu: 5 },
      { id: 'd3', name: 'Sala 2 - RaspberryPi', status: 'online', location: 'Sala 2', cpu: 28 },
      { id: 'd4', name: 'Sala 2 - Mixer', status: 'offline', location: 'Sala 2', cpu: 10 },
      { id: 'd7', name: 'Sala 2 - Tornamesa DJ', status: 'online', location: 'Sala 2', cpu: 12 },
      { id: 'd5', name: 'Sala 3 - Tornamesa DJ', status: 'online', location: 'Sala 3', cpu: 12 },
      { id: 'd6', name: 'Sala 3 - Bocina D', status: 'offline', location: 'Sala 3', cpu: 9 }
    ];
    setDevices(initialDevices);
  }, []);

  const detectAndLogChanges = (oldZones, newZones) => {
    const activities = [];
    const now = new Date();

    newZones.forEach(newZone => {
      const oldZone = oldZones.find(z => z.id === newZone.id);
      if (!oldZone) return;

      // Detectar activación/desactivación
      if (oldZone.isActive !== newZone.isActive) {
        activities.push({
          id: Date.now() + Math.random(),
          type: 'zone',
          message: newZone.isActive 
            ? `Zona ${newZone.name} activada` 
            : `Zona ${newZone.name} desactivada`,
          time: formatTimeAgo(now),
          status: newZone.isActive ? 'success' : 'warning',
          timestamp: now.getTime()
        });
      }

      // Detectar cambios de volumen significativos (>5%)
      if (Math.abs((oldZone.volume || 0) - (newZone.volume || 0)) > 5) {
        activities.push({
          id: Date.now() + Math.random(),
          type: 'zone',
          message: `Zona ${newZone.name} volumen ajustado a ${newZone.volume}%`,
          time: formatTimeAgo(now),
          status: 'success',
          timestamp: now.getTime()
        });
      }
    });

    if (activities.length > 0) {
      const currentActivity = JSON.parse(localStorage.getItem('dashboard_activity') || '[]');
      const updated = [...activities, ...currentActivity].slice(0, 20); // Mantener solo las últimas 20
      localStorage.setItem('dashboard_activity', JSON.stringify(updated));
      setRecentActivity(updated);
    }
  };

  const formatTimeAgo = (date) => {
    if (!date) return 'Reciente';
    const now = new Date();
    const dateObj = date instanceof Date ? date : new Date(date);
    const diffMs = now - dateObj;
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'Hace unos segundos';
    if (diffMins < 60) return `Hace ${diffMins} min`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `Hace ${diffHours} h`;
    const diffDays = Math.floor(diffHours / 24);
    return `Hace ${diffDays} días`;
  };

  // Calcular estadísticas reales
  const systemStats = useMemo(() => {
    const activeZones = zones.filter(z => z.isActive).length;
    const totalZones = zones.length || 6;
    const onlineDevices = devices.filter(d => d.status === 'online').length;
    const totalDevices = devices.length || 7;
    
    // Calcular salud del sistema basado en dispositivos online y zonas activas
    const deviceHealth = totalDevices > 0 ? (onlineDevices / totalDevices) * 100 : 0;
    const zoneHealth = totalZones > 0 ? (activeZones / totalZones) * 50 : 0;
    const systemHealth = Math.round((deviceHealth * 0.6) + (zoneHealth * 0.4));

    // Calcular calidad de audio basado en volúmenes promedio
    const avgVolume = zones.length > 0
      ? zones.reduce((sum, z) => sum + (z.volume || 0), 0) / zones.length
      : 50;
    const audioQuality = Math.min(100, Math.round((avgVolume / 100) * 80 + 20));

    // Calcular CPU promedio
    const avgCPU = devices.length > 0
      ? devices.reduce((sum, d) => sum + (d.cpu || 0), 0) / devices.length
      : 20;

    return {
      totalZones,
      activeZones,
      totalDevices,
      onlineDevices,
      systemHealth: Math.max(0, Math.min(100, systemHealth)),
      audioQuality: Math.max(0, Math.min(100, audioQuality)),
      avgCPU: Math.round(avgCPU),
      avgLatency: 18,
      bandwidth: 45
    };
  }, [zones, devices]);

  const getStatusIcon = (status) => {
    switch(status) {
      case 'success': return <MdCheckCircle className="status-icon success" />;
      case 'warning': return <MdWarning className="status-icon warning" />;
      case 'error': return <MdError className="status-icon error" />;
      default: return null;
    }
  };

  return (
    <div className="dashboard-page-container">
      <div className="dashboard-header">
        <div className="dashboard-header-left">
          <h1 className="modal-title">{t('dashboard.title')}</h1>
          <p className="dashboard-subtitle">
            {t('dashboard.subtitle')}
          </p>
        </div>
        <div className="dashboard-header-actions">
          {onBack && (
            <button className="dashboard-back-btn" onClick={onBack}>
              <MdArrowBack style={{ marginRight: 6 }} />
              {t('dashboard.back')}
            </button>
          )}
        </div>
      </div>

      <div className="dashboard-content">
        {/* Estadísticas principales */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon zones-icon">
              <MdSpeakerGroup />
            </div>
            <div className="stat-content">
              <div className="stat-value">{systemStats.activeZones}/{systemStats.totalZones}</div>
              <div className="stat-label">{t('dashboard.activeZones')}</div>
              <div className="stat-progress">
                <div 
                  className="stat-progress-bar" 
                  style={{ width: `${(systemStats.activeZones / systemStats.totalZones) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon devices-icon">
              <MdDevices />
            </div>
            <div className="stat-content">
              <div className="stat-value">{systemStats.onlineDevices}/{systemStats.totalDevices}</div>
              <div className="stat-label">{t('dashboard.onlineDevices')}</div>
              <div className="stat-progress">
                <div 
                  className="stat-progress-bar" 
                  style={{ width: `${(systemStats.onlineDevices / systemStats.totalDevices) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon health-icon">
              <FaSignal />
            </div>
            <div className="stat-content">
              <div className="stat-value">{systemStats.systemHealth}%</div>
              <div className="stat-label">{t('dashboard.systemHealth')}</div>
              <div className="stat-progress">
                <div 
                  className="stat-progress-bar health-bar" 
                  style={{ width: `${systemStats.systemHealth}%` }}
                ></div>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon quality-icon">
              <MdMusicNote />
            </div>
            <div className="stat-content">
              <div className="stat-value">{systemStats.audioQuality}%</div>
              <div className="stat-label">{t('dashboard.audioQuality')}</div>
              <div className="stat-progress">
                <div 
                  className="stat-progress-bar quality-bar" 
                  style={{ width: `${systemStats.audioQuality}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Gráfico de rendimiento y actividad reciente */}
        <div className="dashboard-grid">
          <div className="dashboard-card performance-card">
            <div className="card-header">
              <h3>
                <MdTrendingUp style={{ marginRight: 8 }} />
                {t('dashboard.performance')}
              </h3>
            </div>
            <div className="performance-content">
              <div className="performance-item">
                <div className="performance-label">{t('dashboard.avgCpu')}</div>
                <div className="performance-value">{systemStats.avgCPU}%</div>
                <div className="performance-bar">
                  <div className="performance-fill" style={{ width: `${systemStats.avgCPU}%` }}></div>
                </div>
              </div>
              <div className="performance-item">
                <div className="performance-label">{t('dashboard.avgLatency')}</div>
                <div className="performance-value">{systemStats.avgLatency}ms</div>
                <div className="performance-bar">
                  <div className="performance-fill latency-fill" style={{ width: `${systemStats.avgLatency}%` }}></div>
                </div>
              </div>
              <div className="performance-item">
                <div className="performance-label">{t('dashboard.bandwidth')}</div>
                <div className="performance-value">{systemStats.bandwidth} Mbps</div>
                <div className="performance-bar">
                  <div className="performance-fill bandwidth-fill" style={{ width: `${systemStats.bandwidth}%` }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="dashboard-card activity-card">
            <div className="card-header">
              <h3>
                <MdCheckCircle style={{ marginRight: 8 }} />
                {t('dashboard.recentActivity')}
              </h3>
            </div>
            <div className="activity-list">
              {recentActivity.length > 0 ? (
                recentActivity.map((activity) => (
                  <div key={activity.id} className="activity-item">
                    <div className="activity-icon">
                      {getStatusIcon(activity.status)}
                    </div>
                    <div className="activity-content">
                      <div className="activity-message">{activity.message}</div>
                      <div className="activity-time">{activity.time}</div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="no-activity">
                  <p>{t('dashboard.noActivity')}</p>
                  <p className="activity-hint">{t('dashboard.activityHint')}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Información del sistema */}
        <div className="dashboard-card system-info-card">
          <div className="card-header">
            <h3>
              <FaMicrochip style={{ marginRight: 8 }} />
              {t('dashboard.systemInfo')}
            </h3>
          </div>
          <div className="system-info-grid">
            <div className="info-item">
              <div className="info-label">{t('dashboard.version')}</div>
              <div className="info-value">v2.1.0</div>
            </div>
            <div className="info-item">
              <div className="info-label">{t('dashboard.lastUpdate')}</div>
              <div className="info-value">Hace 2 días</div>
            </div>
            <div className="info-item">
              <div className="info-label">{t('dashboard.currentUser')}</div>
              <div className="info-value">{user?.username}</div>
            </div>
            <div className="info-item">
              <div className="info-label">{t('dashboard.uptime')}</div>
              <div className="info-value">12 días</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;

