/**
 * Centralized ZYNORA visual theme tokens.
 * Matches the official poster color system strictly.
 */
export const ZYNORA_THEME = {
  colors: {
    background: '#000000',
    surface: '#030906',
    surfaceElevated: '#05100A',
    primaryNeon: '#39FF88',
    secondaryGreen: '#22C55E',
    borderGreen: '#245C42',
    primaryText: '#F1FFF5',
    secondaryText: '#A5B5AA',
    mutedTerminalText: '#779486',
  },
  fonts: {
    mono: "'JetBrains Mono', ui-monospace, monospace",
    display: "'Space Grotesk', 'Inter', sans-serif",
  },
} as const;
