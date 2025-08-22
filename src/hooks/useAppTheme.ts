import { useTheme } from '../theme';
import { useCallback } from 'react';

export const useAppTheme = () => {
  const {
    colors,
    typography,
    spacing,
    isDark,
    accessibility,
    setColorScheme,
    setAccessibility,
    getTextStyle,
  } = useTheme();

  // Toggle between light and dark mode
  const toggleColorScheme = useCallback(() => {
    setColorScheme(isDark ? 'light' : 'dark');
  }, [isDark, setColorScheme]);

  // Toggle high contrast mode
  const toggleHighContrast = useCallback(() => {
    setAccessibility({
      isHighContrast: !accessibility.isHighContrast,
    });
  }, [accessibility.isHighContrast, setAccessibility]);

  // Adjust font size
  const adjustFontSize = useCallback(
    (increment: boolean) => {
      const newScale = increment
        ? Math.min(accessibility.fontSizeScale + 0.1, 2.0) // Max 2x scaling
        : Math.max(accessibility.fontSizeScale - 0.1, 0.8); // Min 0.8x scaling
      
      setAccessibility({
        fontSizeScale: parseFloat(newScale.toFixed(1)),
      });
    },
    [accessibility.fontSizeScale, setAccessibility]
  );

  // Toggle bold text
  const toggleBoldText = useCallback(() => {
    setAccessibility({
      isBoldText: !accessibility.isBoldText,
    });
  }, [accessibility.isBoldText, setAccessibility]);

  // Toggle reduce motion
  const toggleReduceMotion = useCallback(() => {
    setAccessibility({
      isReduceMotion: !accessibility.isReduceMotion,
    });
  }, [accessibility.isReduceMotion, setAccessibility]);

  // Reset all accessibility settings to default
  const resetAccessibility = useCallback(() => {
    setAccessibility({
      isHighContrast: false,
      fontSizeScale: 1.0,
      isBoldText: false,
      isReduceMotion: false,
    });
  }, [setAccessibility]);

  return {
    // Theme values
    colors,
    typography,
    spacing,
    isDark,
    
    // Accessibility settings
    accessibility,
    
    // Theme actions
    toggleColorScheme,
    toggleHighContrast,
    adjustFontSize,
    toggleBoldText,
    toggleReduceMotion,
    resetAccessibility,
    
    // Style helpers
    getTextStyle,
    
    // Spacing helper with accessibility scaling
    getSpacing: spacing,
  };
};

export default useAppTheme;
