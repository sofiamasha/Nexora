import { createContext, useContext, useEffect, useState } from 'react';
import { useTimeOfDay } from '../../hooks/useTimeOfDay';

const ThemeContext = createContext(null);

/**
 * ThemeProvider — Gerencia o tema adaptativo (manhã/noite).
 * Aplica data-time no <html> e permite override manual.
 */
export function ThemeProvider({ children }) {
  const { period } = useTimeOfDay();
  const [manualOverride, setManualOverride] = useState(null);

  const activeTheme = manualOverride || period;

  useEffect(() => {
    document.documentElement.setAttribute('data-time', activeTheme);
  }, [activeTheme]);

  const toggleTheme = () => {
    setManualOverride(prev => {
      if (prev === null) return activeTheme === 'morning' ? 'night' : 'morning';
      return prev === 'morning' ? 'night' : 'morning';
    });
  };

  const resetToAuto = () => setManualOverride(null);

  return (
    <ThemeContext.Provider value={{
      theme: activeTheme,
      isAuto: manualOverride === null,
      toggleTheme,
      resetToAuto,
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
}
