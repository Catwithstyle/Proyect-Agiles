import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('app_theme') || 'dark';
    return saved;
  });

  useEffect(() => {
    // Aplicar tema al cargar
    applyTheme(theme);
  }, []);

  useEffect(() => {
    localStorage.setItem('app_theme', theme);
    applyTheme(theme);
  }, [theme]);

  const applyTheme = (themeName) => {
    const root = document.documentElement;
    
    if (themeName === 'light') {
      // Tema claro mejorado con mejores contrastes y colores
      root.style.setProperty('--bg-main', '#F8FAFC');
      root.style.setProperty('--bg-card', '#FFFFFF');
      root.style.setProperty('--bg-sidebar', '#F1F5F9');
      root.style.setProperty('--text-primary', '#0F172A');
      root.style.setProperty('--text-secondary', '#475569');
      root.style.setProperty('--color-bg-dark', '#F1F5F9');
      root.style.setProperty('--color-card-dark', '#FFFFFF');
      root.style.setProperty('--color-text-light', '#0F172A');
      root.style.setProperty('--color-input-bg', '#F8FAFC');
      root.style.setProperty('--color-primary', '#4F46E5');
      root.style.setProperty('--color-primary-hover', '#6366F1');
      root.style.setProperty('--border-color', 'rgba(15, 23, 42, 0.1)');
      root.style.setProperty('--slider-track-bg', '#E2E8F0');
      root.style.setProperty('--slider-thumb-bg', '#475569');
      root.style.setProperty('--accent-color', '#4F46E5');
      root.style.setProperty('--status-dot-active', '#10B981');
      root.style.setProperty('--color-online', '#10B981');
      root.style.setProperty('--color-error', '#EF4444');
    } else if (themeName === 'dark') {
      // Tema oscuro
      root.style.setProperty('--bg-main', '#212A3E');
      root.style.setProperty('--bg-card', '#394867');
      root.style.setProperty('--bg-sidebar', '#1E293B');
      root.style.setProperty('--text-primary', '#F1F6F9');
      root.style.setProperty('--text-secondary', '#9BA4B5');
      root.style.setProperty('--color-bg-dark', '#0f1724');
      root.style.setProperty('--color-card-dark', '#1b2532');
      root.style.setProperty('--color-text-light', '#E0E5EC');
      root.style.setProperty('--color-input-bg', '#2C3545');
      root.style.setProperty('--color-primary', '#5C6BC0');
      root.style.setProperty('--color-primary-hover', '#7986CB');
      root.style.setProperty('--border-color', 'rgba(209, 214, 225, 0.892)');
      root.style.setProperty('--slider-track-bg', '#212A3E');
      root.style.setProperty('--slider-thumb-bg', '#F1F6F9');
      root.style.setProperty('--accent-color', '#9BA4B5');
      root.style.setProperty('--status-dot-active', '#10b981');
      root.style.setProperty('--color-online', '#39D353');
      root.style.setProperty('--color-error', '#EF5350');
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

