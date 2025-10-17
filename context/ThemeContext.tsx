import React, { createContext, useState, useContext, ReactNode, useLayoutEffect } from 'react';
import { themes, ThemeName } from '../themes';

interface IThemeContext {
  theme: ThemeName;
  setTheme: (name: ThemeName | string) => void;
  themes: typeof themes;
}

const ThemeContext = createContext<IThemeContext | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<ThemeName>("Solaris Sunrise");

  useLayoutEffect(() => {
    const selectedTheme = themes[theme];
    const root = document.documentElement;
    for (const [key, value] of Object.entries(selectedTheme)) {
      // FIX: Cast value to string as `setProperty` expects a string for its second argument.
      root.style.setProperty(key, value as string);
    }
  }, [theme]);

  const value = {
    theme,
    setTheme: (name: string) => setTheme(name as ThemeName),
    themes
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};