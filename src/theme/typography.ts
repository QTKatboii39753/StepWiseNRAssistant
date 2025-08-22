import { PixelRatio, Platform } from 'react-native';

// Base font size in points (not pixels)
const BASE_FONT_SIZE = 16;

// Scale factor for different text variants
export const FONT_SCALE_FACTORS = {
  displayLarge: 3.0,
  displayMedium: 2.5,
  displaySmall: 2.0,
  headlineLarge: 2.0,
  headlineMedium: 1.75,
  headlineSmall: 1.5,
  titleLarge: 1.375,
  titleMedium: 1.25,
  titleSmall: 1.125,
  bodyLarge: 1.0,
  bodyMedium: 0.875,
  bodySmall: 0.75,
  labelLarge: 0.875,
  labelMedium: 0.75,
  labelSmall: 0.7,
};

// Line height multipliers
export const LINE_HEIGHT_MULTIPLIERS = {
  display: 1.2,
  heading: 1.3,
  title: 1.4,
  body: 1.5,
  label: 1.2,
};

// Font weights
export const FONT_WEIGHTS = {
  light: '300',
  regular: '400',
  medium: '500',
  semiBold: '600',
  bold: '700',
};

// Font families (you can customize these based on your app's fonts)
export const FONT_FAMILIES = {
  light: 'System',
  regular: 'System',
  medium: 'System',
  semiBold: 'System',
  bold: 'System',
};

// Generate responsive font sizes with accessibility support
export const generateTypography = (scaleFactor: number = 1, isHighContrast: boolean = false) => {
  // Adjust base size based on accessibility settings
  const scaledBaseSize = BASE_FONT_SIZE * scaleFactor;
  
  // Adjust contrast for high contrast mode
  const contrastAdjustment = isHighContrast ? 1.2 : 1;

  const typography = {
    // Display styles
    displayLarge: {
      fontSize: Math.round(scaledBaseSize * FONT_SCALE_FACTORS.displayLarge * contrastAdjustment),
      lineHeight: Math.round(scaledBaseSize * FONT_SCALE_FACTORS.displayLarge * LINE_HEIGHT_MULTIPLIERS.display * contrastAdjustment),
      fontFamily: FONT_FAMILIES.light,
      letterSpacing: 0,
    },
    displayMedium: {
      fontSize: Math.round(scaledBaseSize * FONT_SCALE_FACTORS.displayMedium * contrastAdjustment),
      lineHeight: Math.round(scaledBaseSize * FONT_SCALE_FACTORS.displayMedium * LINE_HEIGHT_MULTIPLIERS.display * contrastAdjustment),
      fontFamily: FONT_FAMILIES.regular,
      letterSpacing: 0,
    },
    displaySmall: {
      fontSize: Math.round(scaledBaseSize * FONT_SCALE_FACTORS.displaySmall * contrastAdjustment),
      lineHeight: Math.round(scaledBaseSize * FONT_SCALE_FACTORS.displaySmall * LINE_HEIGHT_MULTIPLIERS.display * contrastAdjustment),
      fontFamily: FONT_FAMILIES.regular,
      letterSpacing: 0,
    },
    
    // Headline styles
    headlineLarge: {
      fontSize: Math.round(scaledBaseSize * FONT_SCALE_FACTORS.headlineLarge * contrastAdjustment),
      lineHeight: Math.round(scaledBaseSize * FONT_SCALE_FACTORS.headlineLarge * LINE_HEIGHT_MULTIPLIERS.heading * contrastAdjustment),
      fontFamily: FONT_FAMILIES.regular,
      letterSpacing: 0,
    },
    headlineMedium: {
      fontSize: Math.round(scaledBaseSize * FONT_SCALE_FACTORS.headlineMedium * contrastAdjustment),
      lineHeight: Math.round(scaledBaseSize * FONT_SCALE_FACTORS.headlineMedium * LINE_HEIGHT_MULTIPLIERS.heading * contrastAdjustment),
      fontFamily: FONT_FAMILIES.regular,
      letterSpacing: 0,
    },
    headlineSmall: {
      fontSize: Math.round(scaledBaseSize * FONT_SCALE_FACTORS.headlineSmall * contrastAdjustment),
      lineHeight: Math.round(scaledBaseSize * FONT_SCALE_FACTORS.headlineSmall * LINE_HEIGHT_MULTIPLIERS.heading * contrastAdjustment),
      fontFamily: FONT_FAMILIES.medium,
      letterSpacing: 0,
    },
    
    // Title styles
    titleLarge: {
      fontSize: Math.round(scaledBaseSize * FONT_SCALE_FACTORS.titleLarge * contrastAdjustment),
      lineHeight: Math.round(scaledBaseSize * FONT_SCALE_FACTORS.titleLarge * LINE_HEIGHT_MULTIPLIERS.title * contrastAdjustment),
      fontFamily: FONT_FAMILIES.regular,
      letterSpacing: 0,
    },
    titleMedium: {
      fontSize: Math.round(scaledBaseSize * FONT_SCALE_FACTORS.titleMedium * contrastAdjustment),
      lineHeight: Math.round(scaledBaseSize * FONT_SCALE_FACTORS.titleMedium * LINE_HEIGHT_MULTIPLIERS.title * contrastAdjustment),
      fontFamily: FONT_FAMILIES.medium,
      letterSpacing: 0.15,
    },
    titleSmall: {
      fontSize: Math.round(scaledBaseSize * FONT_SCALE_FACTORS.titleSmall * contrastAdjustment),
      lineHeight: Math.round(scaledBaseSize * FONT_SCALE_FACTORS.titleSmall * LINE_HEIGHT_MULTIPLIERS.title * contrastAdjustment),
      fontFamily: FONT_FAMILIES.medium,
      letterSpacing: 0.1,
    },
    
    // Body styles
    bodyLarge: {
      fontSize: Math.round(scaledBaseSize * FONT_SCALE_FACTORS.bodyLarge * contrastAdjustment),
      lineHeight: Math.round(scaledBaseSize * FONT_SCALE_FACTORS.bodyLarge * LINE_HEIGHT_MULTIPLIERS.body * contrastAdjustment),
      fontFamily: FONT_FAMILIES.regular,
      letterSpacing: 0.5,
    },
    bodyMedium: {
      fontSize: Math.round(scaledBaseSize * FONT_SCALE_FACTORS.bodyMedium * contrastAdjustment),
      lineHeight: Math.round(scaledBaseSize * FONT_SCALE_FACTORS.bodyMedium * LINE_HEIGHT_MULTIPLIERS.body * contrastAdjustment),
      fontFamily: FONT_FAMILIES.regular,
      letterSpacing: 0.25,
    },
    bodySmall: {
      fontSize: Math.round(scaledBaseSize * FONT_SCALE_FACTORS.bodySmall * contrastAdjustment),
      lineHeight: Math.round(scaledBaseSize * FONT_SCALE_FACTORS.bodySmall * LINE_HEIGHT_MULTIPLIERS.body * contrastAdjustment),
      fontFamily: FONT_FAMILIES.regular,
      letterSpacing: 0.4,
    },
    
    // Label styles
    labelLarge: {
      fontSize: Math.round(scaledBaseSize * FONT_SCALE_FACTORS.labelLarge * contrastAdjustment),
      lineHeight: Math.round(scaledBaseSize * FONT_SCALE_FACTORS.labelLarge * LINE_HEIGHT_MULTIPLIERS.label * contrastAdjustment),
      fontFamily: FONT_FAMILIES.medium,
      letterSpacing: 0.5,
      textTransform: 'uppercase' as const,
    },
    labelMedium: {
      fontSize: Math.round(scaledBaseSize * FONT_SCALE_FACTORS.labelMedium * contrastAdjustment),
      lineHeight: Math.round(scaledBaseSize * FONT_SCALE_FACTORS.labelMedium * LINE_HEIGHT_MULTIPLIERS.label * contrastAdjustment),
      fontFamily: FONT_FAMILIES.medium,
      letterSpacing: 0.5,
      textTransform: 'uppercase' as const,
    },
    labelSmall: {
      fontSize: Math.round(scaledBaseSize * FONT_SCALE_FACTORS.labelSmall * contrastAdjustment),
      lineHeight: Math.round(scaledBaseSize * FONT_SCALE_FACTORS.labelSmall * LINE_HEIGHT_MULTIPLIERS.label * contrastAdjustment),
      fontFamily: FONT_FAMILIES.medium,
      letterSpacing: 0.5,
      textTransform: 'uppercase' as const,
    },
  };

  return typography;
};

// Default typography with normal settings
export const typography = generateTypography(1, false);

export type TypographyVariant = keyof ReturnType<typeof generateTypography>;

export const getScaledFontSize = (baseSize: number, scaleFactor: number = 1): number => {
  return Math.round(baseSize * scaleFactor);
};

export const getLineHeight = (fontSize: number, multiplier: number = 1.5): number => {
  return Math.round(fontSize * multiplier);
};
