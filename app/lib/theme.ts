export interface ThemeColors {
  background: string;
  foreground: string;
  surface: string;
  surfaceRaised: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  accent: string;
  accentHover: string;
  accentSoft: string;
  borderSubtle: string;
  borderFocus: string;
  hoverSurface: string;
  sectionAlt: string;
}

export interface Theme {
  name: string;
  colors: ThemeColors;
  grays: {
    gray1000: string;
    gray900: string;
    gray800: string;
    gray700: string;
    gray600: string;
    gray500: string;
    gray400: string;
    gray300: string;
    gray200: string;
    gray100: string;
    gray50: string;
  };
}

// Vercel Design System Grays
export const vercelGrays = {
  gray1000: 'hsl(0, 0%, 6%)',
  gray900: 'hsl(0, 0%, 9%)',
  gray800: 'hsl(0, 0%, 12%)',
  gray700: 'hsl(0, 0%, 15%)',
  gray600: 'hsl(0, 0%, 21%)',
  gray500: 'hsl(0, 0%, 39%)',
  gray400: 'hsl(0, 0%, 52%)',
  gray300: 'hsl(0, 0%, 71%)',
  gray200: 'hsl(0, 0%, 89%)',
  gray100: 'hsl(0, 0%, 96%)',
  gray50: 'hsl(0, 0%, 98%)',
};

// Vercel Dark Theme (Current)
export const vercelDarkTheme: Theme = {
  name: 'Vercel Dark',
  colors: {
    background: '#000000',
    foreground: '#ffffff',
    surface: '#ffffff',
    surfaceRaised: '#ffffff',
    textPrimary: '#ffffff',
    textSecondary: vercelGrays.gray300,
    textMuted: vercelGrays.gray400,
    accent: vercelGrays.gray700,
    accentHover: vercelGrays.gray600,
    accentSoft: vercelGrays.gray900,
    borderSubtle: vercelGrays.gray800,
    borderFocus: vercelGrays.gray500,
    hoverSurface: vercelGrays.gray900,
    sectionAlt: vercelGrays.gray900,
  },
  grays: vercelGrays,
};

// Vercel Light Theme (Alternative)
export const vercelLightTheme: Theme = {
  name: 'Vercel Light',
  colors: {
    background: '#ffffff',
    foreground: vercelGrays.gray1000,
    surface: '#ffffff',
    surfaceRaised: '#ffffff',
    textPrimary: vercelGrays.gray1000,
    textSecondary: vercelGrays.gray600,
    textMuted: vercelGrays.gray400,
    accent: vercelGrays.gray1000,
    accentHover: vercelGrays.gray800,
    accentSoft: vercelGrays.gray50,
    borderSubtle: vercelGrays.gray200,
    borderFocus: vercelGrays.gray1000,
    hoverSurface: vercelGrays.gray50,
    sectionAlt: vercelGrays.gray50,
  },
  grays: vercelGrays,
};

// Default theme
export const defaultTheme = vercelDarkTheme;

// Theme utilities
export function applyTheme(theme: Theme) {
  const root = document.documentElement;

  // Apply semantic colors
  root.style.setProperty('--background', theme.colors.background);
  root.style.setProperty('--foreground', theme.colors.foreground);
  root.style.setProperty('--surface', theme.colors.surface);
  root.style.setProperty('--surface-raised', theme.colors.surfaceRaised);
  root.style.setProperty('--text-primary', theme.colors.textPrimary);
  root.style.setProperty('--text-secondary', theme.colors.textSecondary);
  root.style.setProperty('--text-muted', theme.colors.textMuted);
  root.style.setProperty('--accent', theme.colors.accent);
  root.style.setProperty('--accent-hover', theme.colors.accentHover);
  root.style.setProperty('--accent-soft', theme.colors.accentSoft);
  root.style.setProperty('--border-subtle', theme.colors.borderSubtle);
  root.style.setProperty('--border-focus', theme.colors.borderFocus);
  root.style.setProperty('--hover-surface', theme.colors.hoverSurface);
  root.style.setProperty('--section-alt', theme.colors.sectionAlt);

  // Apply Vercel grays
  root.style.setProperty('--ds-gray-1000', theme.grays.gray1000);
  root.style.setProperty('--ds-gray-900', theme.grays.gray900);
  root.style.setProperty('--ds-gray-800', theme.grays.gray800);
  root.style.setProperty('--ds-gray-700', theme.grays.gray700);
  root.style.setProperty('--ds-gray-600', theme.grays.gray600);
  root.style.setProperty('--ds-gray-500', theme.grays.gray500);
  root.style.setProperty('--ds-gray-400', theme.grays.gray400);
  root.style.setProperty('--ds-gray-300', theme.grays.gray300);
  root.style.setProperty('--ds-gray-200', theme.grays.gray200);
  root.style.setProperty('--ds-gray-100', theme.grays.gray100);
  root.style.setProperty('--ds-gray-50', theme.grays.gray50);
}

// Theme persistence
export function saveTheme(themeName: string) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('portfolio-theme', themeName);
  }
}

export function loadSavedTheme(): string | null {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('portfolio-theme');
  }
  return null;
}

// Get theme by name
export function getThemeByName(name: string): Theme {
  switch (name) {
    case 'Vercel Light':
      return vercelLightTheme;
    case 'Vercel Dark':
    default:
      return vercelDarkTheme;
  }
}

// Available themes
export const availableThemes = [vercelDarkTheme, vercelLightTheme];
