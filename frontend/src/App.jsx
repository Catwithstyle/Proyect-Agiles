import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { LanguageProvider } from './context/LanguageContext.jsx';
import LoginPage from './pages/LoginPage.jsx';
import AdminWelcome from './pages/AdminWelcome.jsx';
import BarkaWelcome from './pages/BarkaWelcome.jsx';
import SoundApp from './SoundApp.jsx';

const AppContent = () => {
  const { user } = useAuth();
  const [showSound, setShowSound] = useState(false);

  if (!user) {
    return <LoginPage />;
  }

  if (showSound) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <div className="sound-nav-bar">
          <div className="sound-nav-content">
            <div className="sound-nav-title">
              <span>Control de Audio</span>
            </div>
            <button className="sound-nav-back-btn" onClick={() => setShowSound(false)}>
              ← Volver al Panel
            </button>
          </div>
        </div>
        <SoundApp />
      </div>
    );
  }

  if (user.username === 'admin') {
    return <AdminWelcome onOpenSound={() => setShowSound(true)} />;
  }

  if (user.username === 'barka') {
    return <BarkaWelcome />;
  }

  return (
    <div style={{ padding: 24 }}>
      <h2>Bienvenido {user.username}</h2>
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;

