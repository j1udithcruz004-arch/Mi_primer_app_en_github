import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);
  const [language, setLanguage] = useState('es');

  const toggleFavorite = (plant) => {
    setFavorites((current) => {
      const exists = current.some((item) => item.id === plant.id);
      if (exists) return current.filter((item) => item.id !== plant.id);
      return [...current, plant];
    });
  };

  const isFavorite = (id) => favorites.some((item) => item.id === id);
const toggleLanguage = () => {
  setLanguage((current) =>
    current === 'es' ? 'maz' : 'es'
  );
};
  return (
    <AppContext.Provider value={{ favorites, toggleFavorite, isFavorite, language, toggleLanguage }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext debe usarse dentro de AppProvider');
  }
  return context;
};
