import React, { memo, useMemo } from 'react';
import { 
  TouchableOpacity, 
  TouchableOpacityProps, 
  StyleSheet, 
  ActivityIndicator, 
  ViewStyle, 
  TextStyle, 
  StyleProp,
  View
} from 'react-native';
import { useAppTheme } from '../hooks/useAppTheme';
import Text, { TextProps } from './Text';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'text' | 'danger';
export type ButtonSize = 'small' | 'medium' | 'large';

export interface ButtonProps extends Omit<TouchableOpacityProps, 'style'> {
  /**
   * The text to display in the button
   */
  title: string;
  /**
   * The variant of the button
   * @default 'primary'
   */
  variant?: ButtonVariant;
  /**
   * The size of the button
   * @default 'medium'
   */
  size?: ButtonSize;
  /**
   * Whether the button is in a loading state
   * @default false
   */
  loading?: boolean;
  /**
   * Whether the button is disabled
   * @default false
   */
  disabled?: boolean;
  /**
   * Whether the button should take up the full width of its container
   * @default false
   */
  fullWidth?: boolean;
  /**
   * The icon to display on the left side of the button
   */
  leftIcon?: React.ReactNode;
  /**
   * The icon to display on the right side of the button
   */
  rightIcon?: React.ReactNode;
  /**
   * Additional styles to apply to the button container
   */
  containerStyle?: ViewStyle;
  /**
   * Additional styles to apply to the button text
   */
  textStyle?: TextStyle;
}

/**
 * A customizable button component that follows the app's design system
 */
const Button: React.FC<ButtonProps> = ({
  title,
  variant = 'primary',
  size = 'medium',
  loading = false,
  disabled = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  containerStyle,
  textStyle,
  onPress,
  ...rest
}) => {
  const { colors, spacing, typography } = useAppTheme();
  
  // Get spacing values from theme
  const { xs, sm, md, lg } = {
    xs: spacing('xs'),
    sm: spacing('sm'),
    md: spacing('md'),
    lg: spacing('lg'),
  };

  // Determine button styles based on variant and state
  const buttonStyles = useMemo<ViewStyle | (ViewStyle | null | undefined)[]>(() => {
    const baseStyle: ViewStyle = {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 8,
      borderWidth: variant === 'outline' ? 1 : 0,
      borderColor: variant === 'outline' ? colors.primary : 'transparent',
      opacity: disabled ? 0.6 : 1,
      width: fullWidth ? '100%' : undefined,
      alignSelf: fullWidth ? 'stretch' : 'flex-start',
    };

    // Size styles with proper spacing values
    const sizeStyles: Record<ButtonSize, ViewStyle> = {
      small: {
        paddingVertical: xs,
        paddingHorizontal: sm,
      },
      medium: {
        paddingVertical: sm,
        paddingHorizontal: md,
      },
      large: {
        paddingVertical: md,
        paddingHorizontal: lg,
      },
    };

    // Variant styles
    const variantStyles: Record<ButtonVariant, ViewStyle> = {
      primary: {
        backgroundColor: colors.primary,
      },
      secondary: {
        backgroundColor: colors.secondary,
      },
      outline: {
        backgroundColor: 'transparent',
      },
      text: {
        backgroundColor: 'transparent',
        paddingHorizontal: 0,
      },
      danger: {
        backgroundColor: colors.error,
      },
    };

    const styles: (ViewStyle | null | undefined)[] = [
      baseStyle,
      sizeStyles[size],
      variantStyles[variant],
      containerStyle,
    ];
    return styles;
  }, [variant, size, disabled, fullWidth, colors, spacing, containerStyle]);

  // Determine text styles based on variant and state
  const { textStyles, textVariant } = useMemo(() => {
    const baseStyle: TextStyle = {
      textAlign: 'center',
    };

    // Text color based on variant
    let color = colors.onPrimary;
    if (variant === 'outline' || variant === 'text') {
      color = colors.primary;
    } else if (variant === 'secondary') {
      color = colors.onSecondary;
    } else if (variant === 'danger') {
      color = colors.onError;
    }

    // Size-based text variant
    const variantMap = {
      small: 'labelMedium' as const,
      medium: 'bodyMedium' as const,
      large: 'bodyLarge' as const,
    };

    return {
      textStyles: [
        baseStyle,
        { color },
        textStyle,
      ],
      textVariant: variantMap[size]
    };
  }, [variant, size, colors, textStyle]);

  const isDisabled = disabled || loading;

  const touchableStyle: StyleProp<ViewStyle> = useMemo(() => {
    const styleArray: (ViewStyle | false | null | undefined)[] = Array.isArray(buttonStyles) 
      ? buttonStyles 
      : [buttonStyles];
    return StyleSheet.flatten(styleArray.filter(Boolean) as ViewStyle[]);
  }, [buttonStyles]);

  const content = useMemo(() => {
    if (loading) {
      return (
        <ActivityIndicator
          testID="activity-indicator"
          size="small"
          color={variant === 'outline' || variant === 'text' ? colors.primary : colors.onPrimary}
          accessibilityLabel="Loading"
        />
      );
    }

    const iconContainerStyle: ViewStyle = { 
      marginHorizontal: 4 
    };

    return (
      <>
        {leftIcon && <View style={iconContainerStyle}>{leftIcon}</View>}
        <Text 
          variant={textVariant}
          style={textStyles as TextStyle}
          bold={size !== 'small'}
          numberOfLines={1}
          ellipsizeMode="tail"
        >
          {title}
        </Text>
        {rightIcon && <View style={iconContainerStyle}>{rightIcon}</View>}
      </>
    );
  }, [loading, variant, colors.primary, colors.onPrimary, leftIcon, rightIcon, size, textVariant, textStyles, title]);

  return (
    <TouchableOpacity
      testID={rest.testID || 'button'}
      style={touchableStyle}
      onPress={isDisabled ? undefined : onPress}
      disabled={isDisabled}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      {...rest}
    >
      {content}
    </TouchableOpacity>
  );
};

export default memo(Button);
