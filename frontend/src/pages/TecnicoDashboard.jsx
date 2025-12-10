import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { 
  MdArrowBack, 
  MdMusicNote, 
  MdLogout, 
  MdMemory,
  MdSpeed,
  MdVolumeUp,
  MdVolumeOff,
  MdRefresh,
  MdList,
  MdClose
} from 'react-icons/md';
import { FaMicrochip, FaWaveSquare } from 'react-icons/fa';

const initialDevices = [
  { id: 'd1', name: 'Sala 1 - RaspberryPi', cpu: 32, jitter: 5, buffer: 120, rtt: 20, lastHeartbeat: new Date().toISOString(), type: 'Raspberry Pi', role: 'Controller', location: 'Sala 1', volume: 34, muted: false, status: 'online', logs: ['Arranque OK'] },
  { id: 'd2', name: 'Sala 1 - Bocina A', cpu: 5, jitter: 2, buffer: 0, rtt: 10, lastHeartbeat: new Date().toISOString(), type: 'Speaker', role: 'PA', location: 'Sala 1', volume: 75, muted: false, status: 'online', logs: ['Nivel OK'] },
  { id: 'd3', name: 'Sala 2 - RaspberryPi', cpu: 28, jitter: 6, buffer: 140, rtt: 22, lastHeartbeat: new Date().toISOString(), type: 'Raspberry Pi', role: 'Controller', location: 'Sala 2', volume: 0, muted: false, status: 'online', logs: ['Arranque OK'] },
  { id: 'd4', name: 'Sala 2 - Mixer', cpu: 10, jitter: 4, buffer: 0, rtt: 18, lastHeartbeat: new Date(Date.now() - 1000 * 60 * 10).toISOString(), type: 'Mixer', role: 'Mixer', location: 'Sala 2', volume: 0, muted: false, status: 'offline', logs: ['No responde - sin heartbeat'] },
  { id: 'd7', name: 'Sala 2 - Tornamesa DJ', cpu: 12, jitter: 7, buffer: 0, rtt: 24, lastHeartbeat: new Date().toISOString(), type: 'Turntable', role: 'DJ', location: 'Sala 2', volume: 60, muted: false, status: 'online', logs: ['Conectada al mixer'] },
  { id: 'd5', name: 'Sala 3 - Tornamesa DJ', cpu: 12, jitter: 8, buffer: 0, rtt: 25, lastHeartbeat: new Date().toISOString(), type: 'Turntable', role: 'DJ', location: 'Sala 3', volume: 62, muted: false, status: 'online', logs: ['Conectada al mixer'] },
  { id: 'd6', name: 'Sala 3 - Bocina D', cpu: 9, jitter: 3, buffer: 0, rtt: 14, lastHeartbeat: new Date(Date.now() - 1000 * 60 * 8).toISOString(), type: 'Speaker', role: 'PA', location: 'Sala 3', volume: 80, muted: false, status: 'offline', logs: ['Desconectada - sin heartbeat'] }
];

const TecnicoDashboard = ({ onBack, onOpenSound }) => {
  const { logout } = useAuth();
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentSala, setCurrentSala] = useState('Sala 1');
  const [showLogsMap, setShowLogsMap] = useState({});

  useEffect(() => {
    const t = setTimeout(() => {
      setDevices(initialDevices);
      setLoading(false);
    }, 200);
    return () => clearTimeout(t);
  }, []);

  const restartDevice = (id) => {
    setDevices((prev) =>
      prev.map((d) =>
        d.id === id
          ? {
              ...d,
              status: 'restarting',
              logs: [...d.logs, `Reinicio solicitado ${new Date().toLocaleString()}`]
            }
          : d
      )
    );
    setTimeout(() => {
      setDevices((prev) =>
        prev.map((d) =>
          d.id === id
            ? {
                ...d,
                status: 'online',
                logs: [...d.logs, `Reinicio completado ${new Date().toLocaleString()}`]
              }
            : d
        )
      );
      alert('Reinicio completado');
    }, 1500);
  };

  const toggleMute = (id) => {
    setDevices((prev) =>
      prev.map((d) =>
        d.id === id
          ? {
              ...d,
              muted: !d.muted,
              logs: [...d.logs, `${!d.muted ? 'Mute' : 'Unmute'} ${new Date().toLocaleString()}`]
            }
          : d
      )
    );
  };

  const setVolumeNoLog = (id, v) => {
    setDevices((prev) => prev.map((d) => (d.id === id ? { ...d, volume: v } : d)));
  };

  const commitVolume = (id) => {
    setDevices((prev) =>
      prev.map((d) =>
        d.id === id ? { ...d, logs: [...d.logs, `Volumen ${d.volume} ${new Date().toLocaleString()}`] } : d
      )
    );
  };

  const toggleLogs = (id) =>
    setShowLogsMap((p) => {
      if (p[id]) return {};
      return { [id]: true };
    });

  const salas = Array.from(new Set(devices.map((d) => d.location)));

  return (
    <div className="tecnico-dashboard-container">
      <div className="tecnico-header">
        <div className="tecnico-header-left">
          <h1 className="modal-title">Panel de Monitoreo Técnico</h1>
          <div className="tecnico-badge">Dashboard de Salud del Sistema</div>
          <p className="tecnico-description">
            Vista general de la salud de los dispositivos de audio por sala
          </p>
        </div>
        <div className="tecnico-header-actions">
          {onBack && (
            <button className="tecnico-action-btn back-btn" onClick={onBack}>
              <MdArrowBack style={{ marginRight: 6 }} />
              Regresar
            </button>
          )}
          {onOpenSound && (
            <button className="tecnico-action-btn sound-btn" onClick={onOpenSound}>
              <MdMusicNote style={{ marginRight: 6 }} />
              Control de sonido
            </button>
          )}
          <button className="tecnico-action-btn logout-btn" onClick={logout}>
            <MdLogout style={{ marginRight: 6 }} />
            Cerrar sesión
          </button>
        </div>
      </div>

      {loading ? (
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Cargando dispositivos...</p>
        </div>
      ) : (
        <div>
          <div className="sala-selector-enhanced">
            <div className="sala-label">Sala:</div>
            {salas.map((s) => (
              <button
                key={s}
                className={`sala-button-enhanced ${currentSala === s ? 'active' : ''}`}
                onClick={() => setCurrentSala(s)}
              >
                {s}
              </button>
            ))}
            <div className="sala-summary-enhanced">
              <span className="summary-active">
                {devices.filter((d) => d.location === currentSala).filter((d) => d.status === 'online').length}
              </span>
              <span className="summary-separator">/</span>
              <span className="summary-total">
                {devices.filter((d) => d.location === currentSala).length}
              </span>
              <span className="summary-label">activos</span>
            </div>
          </div>

          <div className="devices-grid">
            {devices
              .filter((d) => d.location === currentSala)
              .map((device) => (
                <div
                  key={device.id}
                  className={`device-card-enhanced ${device.status === 'online' ? 'online' : device.status === 'restarting' ? 'restarting' : 'offline'}`}
                >
                  <div className="device-card-header">
                    <div className="device-info-main">
                      <h3 className="device-name">{device.name}</h3>
                      <div className="device-meta">
                        <span className="device-type">{device.type}</span>
                        {device.role && <span className="device-role">• {device.role}</span>}
                        <span className="device-heartbeat">• {new Date(device.lastHeartbeat).toLocaleString()}</span>
                      </div>
                    </div>
                    <div className="device-status-section">
                      <span
                        className={`device-status-badge ${
                          device.status === 'online'
                            ? 'online'
                            : device.status === 'restarting'
                            ? 'restarting'
                            : 'offline'
                        }`}
                      >
                        {device.status.toUpperCase()}
                      </span>
                      <button
                        className="device-restart-btn"
                        onClick={() => restartDevice(device.id)}
                        disabled={device.status === 'restarting'}
                      >
                        <MdRefresh className={device.status === 'restarting' ? 'spinning' : ''} />
                        {device.status === 'restarting' ? 'Reiniciando...' : 'Reiniciar'}
                      </button>
                    </div>
                  </div>

                  <div className="device-metrics">
                    <div className="metric-item">
                      <div className="metric-icon">
                        <FaMicrochip />
                      </div>
                      <div className="metric-content">
                        <div className="metric-label">CPU</div>
                        <div className="metric-value">{device.cpu}%</div>
                      </div>
                    </div>
                    <div className="metric-item">
                      <div className="metric-icon">
                        <FaWaveSquare />
                      </div>
                      <div className="metric-content">
                        <div className="metric-label">Jitter</div>
                        <div className="metric-value">{device.jitter} ms</div>
                      </div>
                    </div>
                    {typeof device.volume !== 'undefined' && (
                      <div className="metric-item volume-metric">
                        <div className="metric-icon">
                          <MdVolumeUp />
                        </div>
                        <div className="metric-content">
                          <div className="metric-label">Volumen</div>
                          <input
                            type="range"
                            className="device-volume-slider"
                            min={0}
                            max={100}
                            value={device.volume}
                            onChange={(e) => setVolumeNoLog(device.id, Number(e.target.value))}
                            onMouseUp={() => commitVolume(device.id)}
                          />
                          <div className="metric-value">{device.volume}%</div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="device-actions">
                    <button
                      className="device-action-btn mute-btn"
                      onClick={() => toggleMute(device.id)}
                    >
                      {device.muted ? <MdVolumeOff /> : <MdVolumeUp />}
                      {device.muted ? 'Desmutear' : 'Mutear'}
                    </button>
                    <button
                      className="device-action-btn logs-btn"
                      onClick={() => toggleLogs(device.id)}
                    >
                      <MdList />
                      {showLogsMap[device.id] ? 'Ocultar logs' : `Ver logs (${device.logs.length})`}
                    </button>
                  </div>

                  {showLogsMap[device.id] && (
                    <div className="device-logs-panel-enhanced">
                      <div className="logs-header">
                        <h4>Logs / Errores</h4>
                        <button className="logs-close-btn" onClick={() => toggleLogs(device.id)}>
                          <MdClose />
                        </button>
                      </div>
                      <div className="logs-content">
                        {device.logs.length === 0 ? (
                          <div className="no-logs">Sin logs disponibles</div>
                        ) : (
                          <ul className="logs-list">
                            {device.logs.map((l, i) => (
                              <li key={i} className="log-item">
                                {l}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TecnicoDashboard;

