import React, { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('authUser');
      if (raw) {
        setUser(JSON.parse(raw));
      }
    } catch (e) {
      console.warn('No se pudo leer authUser de localStorage');
    }
  }, []);

  const setAuth = (token, userObj) => {
    localStorage.setItem('authToken', token);
    localStorage.setItem('authUser', JSON.stringify(userObj));
    setUser(userObj);
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('authUser');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setAuth, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

