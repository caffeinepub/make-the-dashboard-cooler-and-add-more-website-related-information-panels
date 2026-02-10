import { useEffect, useState } from 'react';

interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  ambient1: string;
  ambient2: string;
  ambient3: string;
}

const STORAGE_KEY = 'theme-customization';

// Default values from the shipped stylesheet
const DEFAULT_COLORS: ThemeColors = {
  primary: '0.65 0.24 220',
  secondary: '0.75 0.20 290',
  accent: '0.70 0.25 340',
  ambient1: '0.75 0.20 220',
  ambient2: '0.70 0.22 290',
  ambient3: '0.68 0.25 340',
};

const DEFAULT_COLORS_DARK: ThemeColors = {
  primary: '0.70 0.22 220',
  secondary: '0.75 0.18 290',
  accent: '0.65 0.22 340',
  ambient1: '0.35 0.15 220',
  ambient2: '0.32 0.14 290',
  ambient3: '0.30 0.16 340',
};

function getStoredColors(): ThemeColors | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

function setStoredColors(colors: ThemeColors | null) {
  try {
    if (colors) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(colors));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

function applyColors(colors: ThemeColors, isDark: boolean) {
  const root = document.documentElement;
  root.style.setProperty('--primary', colors.primary);
  root.style.setProperty('--secondary', colors.secondary);
  root.style.setProperty('--accent', colors.accent);
  root.style.setProperty('--ambient-1', colors.ambient1);
  root.style.setProperty('--ambient-2', colors.ambient2);
  root.style.setProperty('--ambient-3', colors.ambient3);
}

function resetColors(isDark: boolean) {
  const root = document.documentElement;
  const defaults = isDark ? DEFAULT_COLORS_DARK : DEFAULT_COLORS;
  root.style.setProperty('--primary', defaults.primary);
  root.style.setProperty('--secondary', defaults.secondary);
  root.style.setProperty('--accent', defaults.accent);
  root.style.setProperty('--ambient-1', defaults.ambient1);
  root.style.setProperty('--ambient-2', defaults.ambient2);
  root.style.setProperty('--ambient-3', defaults.ambient3);
}

export function useThemeCustomization() {
  const [colors, setColors] = useState<ThemeColors>(() => {
    const stored = getStoredColors();
    return stored || DEFAULT_COLORS;
  });

  const isDark = document.documentElement.classList.contains('dark');

  // Apply stored colors on mount
  useEffect(() => {
    const stored = getStoredColors();
    if (stored) {
      applyColors(stored, isDark);
      setColors(stored);
    }
  }, []);

  const updateColor = (key: keyof ThemeColors, value: string) => {
    const newColors = { ...colors, [key]: value };
    setColors(newColors);
    applyColors(newColors, isDark);
    setStoredColors(newColors);
  };

  const reset = () => {
    const defaults = isDark ? DEFAULT_COLORS_DARK : DEFAULT_COLORS;
    setColors(defaults);
    resetColors(isDark);
    setStoredColors(null);
  };

  return {
    colors,
    updateColor,
    reset,
    defaults: isDark ? DEFAULT_COLORS_DARK : DEFAULT_COLORS,
  };
}
