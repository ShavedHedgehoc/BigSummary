export interface RecordCardPalette {
  bg: string;
  text: string;
  stateColor: string;
  border?: string;
}

export const RECORD_CARD_CONFIG: Record<
  string,
  { light: RecordCardPalette; dark: RecordCardPalette }
> = {
  null: {
    light: { bg: '#ffffff', text: '#0f172a', stateColor: '#64748b', border: '#e2e8f0' },
    dark: { bg: '#111827', text: '#f8fafc', stateColor: '#94a3b8', border: '#1f2937' },
  },
  in_progress: {
    light: { bg: '#dbeafe', text: '#1e3a8a', stateColor: '#1d4ed8', border: '#93c5fd' },
    dark: { bg: '#1e3a8a', text: '#eff6ff', stateColor: '#93c5fd', border: '#2563eb' },
  },
  completed: {
    light: { bg: '#dcfce7', text: '#14532d', stateColor: '#15803d', border: '#86efac' },
    dark: { bg: '#14532d', text: '#f0fdf4', stateColor: '#86efac', border: '#16a34a' },
  },
  paused: {
    light: { bg: '#fef9c3', text: '#713f12', stateColor: '#a16207', border: '#fde047' },
    dark: { bg: '#713f12', text: '#fefce8', stateColor: '#fde047', border: '#ca8a04' },
  },
  error: {
    light: { bg: '#fee2e2', text: '#7f1d1d', stateColor: '#b91c1c', border: '#fca5a5' },
    dark: { bg: '#7f1d1d', text: '#fef2f2', stateColor: '#fca5a5', border: '#dc2626' },
  },
};
