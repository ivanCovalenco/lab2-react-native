import React, { createContext, useContext, useState, useCallback } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [users, setUsers] = useState({});
  const [currentUser, setCurrentUser] = useState(null);

  const saveUserResult = useCallback((name, result) => {
    setUsers((prev) => ({ ...prev, [name]: result }));
  }, []);

  return (
    <AppContext.Provider
      value={{ users, currentUser, setCurrentUser, saveUserResult }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
