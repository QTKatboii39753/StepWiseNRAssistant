import React, { createContext, useContext, useMemo, useState, useEffect } from 'react';
import { useColorScheme, ColorSchemeName } from 'react-native';
import { colors, ColorScheme, getColorPalette, defaultColorScheme } from './colors';
import { generateTypography, TypographyVariant } from './typography';
import { SpacingScale, getSpacing } from './spacing';

// Export types for external use
export type AccessibilitySettings = {
  isHighContrast: boolean;
  fontSizeScale: number;
  isBoldText: boolean;
  isReduceMotion: boolean;
  isScreenReaderEnabled: boolean;
};

export type ThemeContextType = {
  colorScheme: ColorScheme;
  colors: typeof colors.light;
  typography: ReturnType<typeof generateTypography>;
  spacing: (scale: SpacingScale | number) => number;
  isDark: boolean;
  accessibility: AccessibilitySettings;
  setColorScheme: (scheme: ColorScheme) => void;
  setAccessibility: (settings: Partial<AccessibilitySettings>) => void;
  getTextStyle: (variant: TypographyVariant, style?: any) => any;
};


const defaultAccessibility: AccessibilitySettings = {
  isHighContrast: false,
  fontSizeScale: 1,
  isBoldText: false,
  isReduceMotion: false,
  isScreenReaderEnabled: false,
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

type ThemeProviderProps = {
  children: React.ReactNode;
  initialColorScheme?: ColorScheme;
  initialAccessibility?: Partial<AccessibilitySettings>;
};

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  initialColorScheme,
  initialAccessibility = {},
}) => {
  const systemColorScheme = useColorScheme() as ColorSchemeName;
  const [colorScheme, setColorScheme] = useState<ColorScheme>(
    initialColorScheme || systemColorScheme || defaultColorScheme
  );
  const [accessibility, setAccessibilityState] = useState<AccessibilitySettings>({
    ...defaultAccessibility,
    ...initialAccessibility,
  });

  // Update color scheme when system color scheme changes
  useEffect(() => {
    if (systemColorScheme && !initialColorScheme) {
      setColorScheme(systemColorScheme);
    }
  }, [systemColorScheme, initialColorScheme]);

  // Apply accessibility settings
  const theme = useMemo(() => {
    const isDark = colorScheme === 'dark';
    const isHighContrast = accessibility.isHighContrast;
    const effectiveColorScheme = isHighContrast ? 'highContrast' : colorScheme;
    
    return {
      colors: getColorPalette(effectiveColorScheme as ColorScheme),
      typography: generateTypography(
        accessibility.fontSizeScale,
        isHighContrast
      ),
      isDark,
    };
  }, [colorScheme, accessibility]);

  const setAccessibility = (settings: Partial<AccessibilitySettings>) => {
    setAccessibilityState(prev => ({
      ...prev,
      ...settings,
    }));
  };

  const getTextStyle = (variant: TypographyVariant, style: any = {}) => {
    const baseStyle = theme.typography[variant];
    const textStyle = {
      ...baseStyle,
      color: style.color || theme.colors.text.primary,
      ...style,
    };
    
    // Only apply bold text if accessibility setting is enabled and style doesn't specify a font weight
    if (accessibility.isBoldText && !style.fontWeight) {
      textStyle.fontWeight = 'bold';
    }
    
    return textStyle;
  };

  const contextValue = {
    colorScheme,
    colors: theme.colors,
    typography: theme.typography,
    spacing: (scale: SpacingScale | number) => getSpacing(scale, accessibility.fontSizeScale),
    isDark: theme.isDark,
    accessibility,
    setColorScheme,
    setAccessibility,
    getTextStyle,
  };

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export default ThemeProvider;
