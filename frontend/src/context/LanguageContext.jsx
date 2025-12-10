import React, { createContext, useContext, useState, useEffect } from 'react';

const translations = {
  es: {
    login: {
      title: 'Sistema de Control',
      subtitle: 'Gestiona tus zonas de audio de forma profesional',
      username: 'Usuario',
      password: 'Contraseña',
      enter: 'Entrar',
      invalidCredentials: 'Credenciales inválidas',
      usernamePlaceholder: 'Ingresa tu usuario',
      passwordPlaceholder: 'Ingresa tu contraseña',
      feature1: 'Dashboard en tiempo real',
      feature2: 'Control total del sistema',
      feature3: 'Gestión de múltiples zonas'
    },
    admin: {
      welcome: '¡Bienvenido administrador!',
      loggedAs: 'Has iniciado sesión como',
      tecnico: 'Panel Técnico',
      tecnicoDesc: 'Gestiona dispositivos y monitoreo del sistema',
      sound: 'Control de Sonido',
      soundDesc: 'Gestiona volúmenes, presets y zonas de audio',
      dashboard: 'Dashboard',
      dashboardDesc: 'Vista general del estado del sistema',
      settings: 'Configuración',
      settingsDesc: 'Ajustes y preferencias del sistema',
      logout: 'Cerrar sesión'
    },
    barka: {
      welcome: '¡Bienvenido {username}!',
      sessionOk: 'Sesión iniciada correctamente',
      profile: 'Tu Perfil',
      username: 'Usuario',
      role: 'Usuario estándar',
      logout: 'Cerrar sesión'
    },
    dashboard: {
      title: 'Dashboard del Sistema',
      subtitle: 'Vista general del estado y rendimiento del sistema de audio',
      activeZones: 'Zonas Activas',
      onlineDevices: 'Dispositivos Online',
      systemHealth: 'Salud del Sistema',
      audioQuality: 'Calidad de Audio',
      performance: 'Rendimiento del Sistema',
      recentActivity: 'Actividad Reciente',
      systemInfo: 'Información del Sistema',
      back: 'Volver',
      noActivity: 'No hay actividad reciente',
      activityHint: 'Los cambios en zonas y dispositivos aparecerán aquí',
      avgCpu: 'Uso de CPU promedio',
      avgLatency: 'Latencia promedio',
      bandwidth: 'Ancho de banda',
      version: 'Versión del Sistema',
      lastUpdate: 'Última actualización',
      currentUser: 'Usuario actual',
      uptime: 'Tiempo activo'
    },
    settings: {
      title: 'Configuración',
      subtitle: 'Personaliza las preferencias y ajustes del sistema',
      notifications: 'Notificaciones',
      audio: 'Configuración de Audio',
      system: 'Sistema',
      network: 'Red y Conectividad',
      save: 'Guardar Cambios',
      saved: 'Guardado ✓',
      back: 'Volver',
      pushNotifications: 'Notificaciones Push',
      pushDesc: 'Recibe notificaciones en tiempo real',
      soundNotifications: 'Sonidos de Notificación',
      soundDesc: 'Reproduce sonidos al recibir notificaciones',
      defaultVolume: 'Volumen por Defecto',
      defaultVolumeDesc: 'Volumen inicial cuando se activa una zona',
      maxVolume: 'Volumen Máximo',
      maxVolumeDesc: 'Límite superior para el volumen del sistema',
      fadeTime: 'Tiempo de Fade (segundos)',
      fadeTimeDesc: 'Duración de la transición al cambiar volúmenes',
      autoBackup: 'Respaldo Automático',
      autoBackupDesc: 'Realiza copias de seguridad automáticas',
      theme: 'Tema',
      themeDesc: 'Apariencia visual del sistema',
      themeDark: 'Oscuro',
      themeLight: 'Claro',
      language: 'Idioma',
      languageDesc: 'Idioma de la interfaz',
      autoReconnect: 'Reconexión Automática',
      autoReconnectDesc: 'Reconecta automáticamente si se pierde la conexión',
      timeout: 'Timeout de Conexión (segundos)',
      timeoutDesc: 'Tiempo de espera antes de considerar una conexión perdida',
      seg: 'seg'
    }
  },
  en: {
    login: {
      title: 'Control System',
      subtitle: 'Manage your audio zones professionally',
      username: 'Username',
      password: 'Password',
      enter: 'Enter',
      invalidCredentials: 'Invalid credentials',
      usernamePlaceholder: 'Enter your username',
      passwordPlaceholder: 'Enter your password',
      feature1: 'Real-time dashboard',
      feature2: 'Full system control',
      feature3: 'Multiple zone management'
    },
    admin: {
      welcome: 'Welcome administrator!',
      loggedAs: 'You are logged in as',
      tecnico: 'Technical Panel',
      tecnicoDesc: 'Manage devices and system monitoring',
      sound: 'Sound Control',
      soundDesc: 'Manage volumes, presets and audio zones',
      dashboard: 'Dashboard',
      dashboardDesc: 'Overview of system status',
      settings: 'Settings',
      settingsDesc: 'System preferences and settings',
      logout: 'Logout'
    },
    barka: {
      welcome: 'Welcome {username}!',
      sessionOk: 'Session started successfully',
      profile: 'Your Profile',
      username: 'Username',
      role: 'Standard user',
      logout: 'Logout'
    },
    dashboard: {
      title: 'System Dashboard',
      subtitle: 'Overview of system status and audio performance',
      activeZones: 'Active Zones',
      onlineDevices: 'Online Devices',
      systemHealth: 'System Health',
      audioQuality: 'Audio Quality',
      performance: 'System Performance',
      recentActivity: 'Recent Activity',
      systemInfo: 'System Information',
      back: 'Back',
      noActivity: 'No recent activity',
      activityHint: 'Changes to zones and devices will appear here',
      avgCpu: 'Average CPU usage',
      avgLatency: 'Average latency',
      bandwidth: 'Bandwidth',
      version: 'System Version',
      lastUpdate: 'Last update',
      currentUser: 'Current user',
      uptime: 'Uptime'
    },
    settings: {
      title: 'Settings',
      subtitle: 'Customize system preferences and settings',
      notifications: 'Notifications',
      audio: 'Audio Settings',
      system: 'System',
      network: 'Network & Connectivity',
      save: 'Save Changes',
      saved: 'Saved ✓',
      back: 'Back',
      pushNotifications: 'Push Notifications',
      pushDesc: 'Receive real-time notifications',
      soundNotifications: 'Notification Sounds',
      soundDesc: 'Play sounds when receiving notifications',
      defaultVolume: 'Default Volume',
      defaultVolumeDesc: 'Initial volume when a zone is activated',
      maxVolume: 'Maximum Volume',
      maxVolumeDesc: 'Upper limit for system volume',
      fadeTime: 'Fade Time (seconds)',
      fadeTimeDesc: 'Duration of transition when changing volumes',
      autoBackup: 'Automatic Backup',
      autoBackupDesc: 'Perform automatic backups',
      theme: 'Theme',
      themeDesc: 'System visual appearance',
      themeDark: 'Dark',
      themeLight: 'Light',
      language: 'Language',
      languageDesc: 'Interface language',
      autoReconnect: 'Auto Reconnect',
      autoReconnectDesc: 'Automatically reconnect if connection is lost',
      timeout: 'Connection Timeout (seconds)',
      timeoutDesc: 'Wait time before considering a connection lost',
      seg: 'sec'
    }
  },
  fr: {
    login: {
      title: 'Système de Contrôle',
      subtitle: 'Gérez vos zones audio de manière professionnelle',
      username: 'Utilisateur',
      password: 'Mot de passe',
      enter: 'Entrer',
      invalidCredentials: 'Identifiants invalides',
      usernamePlaceholder: 'Entrez votre nom d\'utilisateur',
      passwordPlaceholder: 'Entrez votre mot de passe',
      feature1: 'Tableau de bord en temps réel',
      feature2: 'Contrôle total du système',
      feature3: 'Gestion de multiples zones'
    },
    admin: {
      welcome: 'Bienvenue administrateur!',
      loggedAs: 'Vous êtes connecté en tant que',
      tecnico: 'Panneau Technique',
      tecnicoDesc: 'Gérez les appareils et la surveillance du système',
      sound: 'Contrôle Audio',
      soundDesc: 'Gérez les volumes, presets et zones audio',
      dashboard: 'Tableau de Bord',
      dashboardDesc: 'Vue d\'ensemble de l\'état du système',
      settings: 'Paramètres',
      settingsDesc: 'Préférences et paramètres du système',
      logout: 'Déconnexion'
    },
    barka: {
      welcome: 'Bienvenue {username}!',
      sessionOk: 'Session démarrée avec succès',
      profile: 'Votre Profil',
      username: 'Utilisateur',
      role: 'Utilisateur standard',
      logout: 'Déconnexion'
    },
    dashboard: {
      title: 'Tableau de Bord du Système',
      subtitle: 'Vue d\'ensemble de l\'état et des performances du système audio',
      activeZones: 'Zones Actives',
      onlineDevices: 'Appareils en Ligne',
      systemHealth: 'Santé du Système',
      audioQuality: 'Qualité Audio',
      performance: 'Performance du Système',
      recentActivity: 'Activité Récente',
      systemInfo: 'Informations du Système',
      back: 'Retour',
      noActivity: 'Aucune activité récente',
      activityHint: 'Les changements de zones et appareils apparaîtront ici',
      avgCpu: 'Utilisation moyenne du CPU',
      avgLatency: 'Latence moyenne',
      bandwidth: 'Bande passante',
      version: 'Version du Système',
      lastUpdate: 'Dernière mise à jour',
      currentUser: 'Utilisateur actuel',
      uptime: 'Temps de fonctionnement'
    },
    settings: {
      title: 'Paramètres',
      subtitle: 'Personnalisez les préférences et paramètres du système',
      notifications: 'Notifications',
      audio: 'Paramètres Audio',
      system: 'Système',
      network: 'Réseau et Connectivité',
      save: 'Enregistrer les Modifications',
      saved: 'Enregistré ✓',
      back: 'Retour',
      pushNotifications: 'Notifications Push',
      pushDesc: 'Recevoir des notifications en temps réel',
      soundNotifications: 'Sons de Notification',
      soundDesc: 'Jouer des sons lors de la réception de notifications',
      defaultVolume: 'Volume par Défaut',
      defaultVolumeDesc: 'Volume initial lors de l\'activation d\'une zone',
      maxVolume: 'Volume Maximum',
      maxVolumeDesc: 'Limite supérieure pour le volume du système',
      fadeTime: 'Temps de Fondu (secondes)',
      fadeTimeDesc: 'Durée de la transition lors du changement de volumes',
      autoBackup: 'Sauvegarde Automatique',
      autoBackupDesc: 'Effectuer des sauvegardes automatiques',
      theme: 'Thème',
      themeDesc: 'Apparence visuelle du système',
      themeDark: 'Sombre',
      themeLight: 'Clair',
      language: 'Langue',
      languageDesc: 'Langue de l\'interface',
      autoReconnect: 'Reconnexion Automatique',
      autoReconnectDesc: 'Se reconnecter automatiquement si la connexion est perdue',
      timeout: 'Délai d\'Expiration de Connexion (secondes)',
      timeoutDesc: 'Temps d\'attente avant de considérer une connexion perdue',
      seg: 'sec'
    }
  }
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('app_language') || 'es';
    return saved;
  });

  useEffect(() => {
    localStorage.setItem('app_language', language);
  }, [language]);

  const t = (key) => {
    const keys = key.split('.');
    let value = translations[language];
    for (const k of keys) {
      value = value?.[k];
    }
    return value || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};

