export interface ColorPalette {
  primary: string;
  primaryDark: string;
  primaryLight: string;
  secondary: string;
  secondaryDark: string;
  secondaryLight: string;
  background: string;
  surface: string;
  error: string;
  onPrimary: string;
  onSecondary: string;
  onBackground: string;
  onSurface: string;
  onError: string;
  text: {
    primary: string;
    secondary: string;
    disabled: string;
    hint: string;
  };
  border: string;
  notification: string;
  success: string;
  warning: string;
  disabled: string;
  placeholder: string;
  backdrop: string;
}

export interface ThemeColors {
  light: ColorPalette;
  dark: ColorPalette;
  highContrast: ColorPalette;
}

export const colors: ThemeColors = {
  light: {
    primary: '#6200EE',
    primaryDark: '#3700B3',
    primaryLight: '#BB86FC',
    secondary: '#03DAC6',
    secondaryDark: '#018786',
    secondaryLight: '#60F5E8',
    background: '#FFFFFF',
    surface: '#F5F5F5',
    error: '#B00020',
    onPrimary: '#FFFFFF',
    onSecondary: '#000000',
    onBackground: '#000000',
    onSurface: '#000000',
    onError: '#FFFFFF',
    text: {
      primary: 'rgba(0, 0, 0, 0.87)',
      secondary: 'rgba(0, 0, 0, 0.6)',
      disabled: 'rgba(0, 0, 0, 0.38)',
      hint: 'rgba(0, 0, 0, 0.38)',
    },
    border: 'rgba(0, 0, 0, 0.12)',
    notification: '#FF5252',
    success: '#4CAF50',
    warning: '#FFC107',
    disabled: 'rgba(0, 0, 0, 0.26)',
    placeholder: 'rgba(0, 0, 0, 0.54)',
    backdrop: 'rgba(0, 0, 0, 0.5)',
  },
  dark: {
    primary: '#BB86FC',
    primaryDark: '#3700B3',
    primaryLight: '#F1E6FF',
    secondary: '#03DAC6',
    secondaryDark: '#018786',
    secondaryLight: '#60F5E8',
    background: '#121212',
    surface: '#1E1E1E',
    error: '#CF6679',
    onPrimary: '#000000',
    onSecondary: '#000000',
    onBackground: '#FFFFFF',
    onSurface: '#FFFFFF',
    onError: '#000000',
    text: {
      primary: 'rgba(255, 255, 255, 0.87)',
      secondary: 'rgba(255, 255, 255, 0.6)',
      disabled: 'rgba(255, 255, 255, 0.38)',
      hint: 'rgba(255, 255, 255, 0.38)',
    },
    border: 'rgba(255, 255, 255, 0.12)',
    notification: '#FF8A80',
    success: '#69F0AE',
    warning: '#FFE082',
    disabled: 'rgba(255, 255, 255, 0.3)',
    placeholder: 'rgba(255, 255, 255, 0.5)',
    backdrop: 'rgba(0, 0, 0, 0.7)',
  },
  highContrast: {
    primary: '#FFEB3B',
    primaryDark: '#FBC02D',
    primaryLight: '#FFF9C4',
    secondary: '#00BCD4',
    secondaryDark: '#0097A7',
    secondaryLight: '#B2EBF2',
    background: '#000000',
    surface: '#121212',
    error: '#FF5252',
    onPrimary: '#000000',
    onSecondary: '#000000',
    onBackground: '#FFFFFF',
    onSurface: '#FFFFFF',
    onError: '#000000',
    text: {
      primary: '#FFFFFF',
      secondary: '#E0E0E0',
      disabled: '#9E9E9E',
      hint: '#9E9E9E',
    },
    border: '#FFFFFF',
    notification: '#FF1744',
    success: '#00E676',
    warning: '#FFAB00',
    disabled: '#616161',
    placeholder: '#9E9E9E',
    backdrop: 'rgba(0, 0, 0, 0.9)',
  },
};

export type ColorScheme = keyof ThemeColors;

export const defaultColorScheme: ColorScheme = 'light';

export const getColorPalette = (scheme: ColorScheme): ColorPalette => {
  return colors[scheme];
};
