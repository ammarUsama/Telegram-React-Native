import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { accents, lightTheme, darkTheme } from '../constants/colors';
import { textSizeSteps } from '../constants/layout';
import { loadJSON, updateSettings, STORAGE_KEYS } from '../utils/storage';

// Powers the live preview on the Chat Appearance screen (Screen 20):
// changing mode / accent / textSize here instantly updates every screen
// that reads `useAppTheme()`, because they all share this one context.
// Every change is also written to AsyncStorage so the choice survives a
// full app restart (settings.theme / settings.accent / settings.textSize).
const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState('dark'); // 'light' | 'dark'
  const [accentKey, setAccentKey] = useState('blue');
  const [textSizeKey, setTextSizeKey] = useState('medium'); // 'small' | 'medium' | 'large'
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    loadJSON(STORAGE_KEYS.settings, null).then((saved) => {
      if (saved) {
        if (saved.theme) setMode(saved.theme);
        if (saved.accent) setAccentKey(saved.accent);
        if (saved.textSize) setTextSizeKey(saved.textSize);
      }
      setHydrated(true);
    });
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    updateSettings({ theme: mode, accent: accentKey, textSize: textSizeKey });
  }, [mode, accentKey, textSizeKey, hydrated]);

  const value = useMemo(() => {
    const colors = mode === 'dark' ? darkTheme : lightTheme;
    return {
      mode,
      setMode,
      accentKey,
      setAccentKey,
      accentColor: accents[accentKey],
      textSizeKey,
      setTextSizeKey,
      fontSize: textSizeSteps[textSizeKey],
      colors,
    };
  }, [mode, accentKey, textSizeKey]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useAppTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useAppTheme must be used inside a ThemeProvider');
  return context;
}
