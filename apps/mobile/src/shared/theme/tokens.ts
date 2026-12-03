export const lightColors = {
  background: '#f8fafc',
  surface: '#ffffff',
  border: '#e2e8f0',
  inputBorder: '#cbd5e1', // change

  textPrimary: '#0f172a',
  textSecondary: '#334155',
  textMuted: '#64748b',
  textPlaceholder: '#94a3b8',
  textInverse: '#ffffff',

  primary: '#0f172a',
  primaryPressed: '#1e293b',

  danger: '#dc2626',
  dangerBg: '#fee2e2',
  dangerBgPressed: '#fecaca',
  dangerBorder: '#fecaca',
  dangerSurface: '#fef2f2',

  headerBg: '#0f172a',
  headerControlBg: '#1e293b',
  headerBorder: '#334155',
  headerText: '#ffffff',
  headerMuted: '#94a3b8',
} as const;

export const darkColors = {
  background: '#090d16',
  surface: '#111827',
  border: '#1f2937',
  inputBorder: '#374151', // change

  textPrimary: '#f8fafc',
  textSecondary: '#e2e8f0',
  textMuted: '#94a3b8',
  textPlaceholder: '#64748b',
  textInverse: '#ffffff',

  primary: '#2563eb',
  primaryPressed: '#1d4ed8',

  danger: '#f87171',
  dangerBg: '#450a0a',
  dangerBgPressed: '#7f1d1d',
  dangerBorder: '#7f1d1d',
  dangerSurface: '#2a0808',

  headerBg: '#060911', // Darker than surface (#111827) for clear separation
  headerControlBg: '#1e293b',
  headerBorder: '#1f2937',
  headerText: '#f8fafc',
  headerMuted: '#94a3b8',
} as const;

export type ThemeColors = { [K in keyof typeof lightColors]: string };
export type ThemeMode = 'light' | 'dark';

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20 } as const;
export const radius = { sm: 8, md: 12 } as const;
