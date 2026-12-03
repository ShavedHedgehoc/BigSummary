import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { Platform, useColorScheme } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import { createCommonStyles } from './common-styles';
import { darkColors, lightColors, type ThemeColors, type ThemeMode } from './tokens';

const THEME_STORAGE_KEY = 'appThemeMode';

type CommonStyles = ReturnType<typeof createCommonStyles>;

interface ThemeContextValue {
  mode: ThemeMode;
  isDark: boolean;
  colors: ThemeColors;
  commonStyles: CommonStyles;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

async function loadSavedTheme(): Promise<ThemeMode | null> {
  const val =
    Platform.OS === 'web'
      ? typeof localStorage !== 'undefined'
        ? localStorage.getItem(THEME_STORAGE_KEY)
        : null
      : await SecureStore.getItemAsync(THEME_STORAGE_KEY);
  return val === 'light' || val === 'dark' ? val : null;
}

async function saveTheme(mode: ThemeMode) {
  if (Platform.OS === 'web') {
    localStorage.setItem(THEME_STORAGE_KEY, mode);
    return;
  }
  await SecureStore.setItemAsync(THEME_STORAGE_KEY, mode);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const systemScheme = useColorScheme();
  const [mode, setMode] = useState<ThemeMode>(systemScheme === 'dark' ? 'dark' : 'light');

  useEffect(() => {
    loadSavedTheme().then((saved) => {
      if (saved) setMode(saved);
    });
  }, []);

  const setTheme = useCallback((nextMode: ThemeMode) => {
    setMode(nextMode);
    saveTheme(nextMode);
  }, []);

  const toggleTheme = useCallback(() => {
    setMode((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      saveTheme(next);
      return next;
    });
  }, []);

  const isDark = mode === 'dark';
  const colors = isDark ? darkColors : lightColors;
  const commonStyles = useMemo(() => createCommonStyles(colors), [colors]);

  const value = useMemo(
    () => ({ mode, isDark, colors, commonStyles, toggleTheme, setTheme }),
    [mode, isDark, colors, commonStyles, toggleTheme, setTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used inside ThemeProvider');
  }
  return ctx;
}
