export * from './colors';
export * from './typography';
export * from './spacing';
export * from './ThemeProvider';

export type { ColorScheme } from './colors';
export type { TypographyVariant } from './typography';
export type { SpacingScale } from './spacing';

// Re-export common types for convenience
export type { ThemeContextType, AccessibilitySettings } from './ThemeProvider';

// Default theme values for quick access
import { colors } from './colors';
import { typography } from './typography';
import { spacing } from './spacing';

export const defaultTheme = {
  colors: colors.light,
  typography,
  spacing,
};
