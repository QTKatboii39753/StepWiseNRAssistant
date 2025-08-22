import { PixelRatio } from 'react-native';

// Base unit for spacing (in density-independent pixels)
const BASE_UNIT = 4;

// Spacing scale factors
export const SPACING_SCALE = {
  none: 0,     // 0px
  xxs: 0.5,    // 2px
  xs: 1,       // 4px
  sm: 2,       // 8px
  md: 3,       // 12px
  lg: 4,       // 16px
  xl: 5,       // 20px
  '2xl': 6,    // 24px
  '3xl': 8,    // 32px
  '4xl': 10,   // 40px
  '5xl': 12,   // 48px
  '6xl': 16,   // 64px
  '7xl': 20,   // 80px
  '8xl': 24,   // 96px
} as const;

export type SpacingScale = keyof typeof SPACING_SCALE;

// Generate spacing values based on the scale
export const spacing = Object.entries(SPACING_SCALE).reduce(
  (acc, [key, value]) => ({
    ...acc,
    [key]: value * BASE_UNIT,
  }),
  {} as Record<SpacingScale, number>
);

// Shortcut for common spacing values
export const S = {
  ...spacing,
  // Aliases for common spacing patterns
  container: spacing['2xl'],
  gutter: spacing.lg,
  cardPadding: spacing.lg,
  buttonPadding: {
    vertical: spacing.sm,
    horizontal: spacing.md,
  },
  // Responsive spacing helpers
  responsive: {
    small: (multiplier: number = 1) => multiplier * spacing.sm,
    medium: (multiplier: number = 1) => multiplier * spacing.md,
    large: (multiplier: number = 1) => multiplier * spacing.lg,
  },
  // Generate consistent spacing for grids and lists
  grid: (columns: number, gutter: keyof typeof spacing = 'md') => {
    return {
      marginHorizontal: -spacing[gutter] / 2,
      item: {
        width: `${100 / columns}%`,
        padding: spacing[gutter] / 2,
      },
    };
  },
};

// Convert pixel values to density-independent pixels
export const dp = (value: number): number => {
  return PixelRatio.roundToNearestPixel(value);
};

// Generate spacing with scaling for accessibility
export const getSpacing = (
  scale: SpacingScale | number,
  accessibilityScale: number = 1
): number => {
  const baseValue =
    typeof scale === 'number' ? scale : spacing[scale as SpacingScale] || 0;
  return dp(baseValue * accessibilityScale);
};
