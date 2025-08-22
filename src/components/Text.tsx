import React, { memo } from 'react';
import { Text as RNText, TextProps as RNTextProps, StyleSheet } from 'react-native';
import { useAppTheme } from '../hooks/useAppTheme';
import { TypographyVariant } from '../theme/typography';

export interface TextProps extends RNTextProps {
  /**
   * The typography variant to use for this text
   * @default 'bodyMedium'
   */
  variant?: TypographyVariant;
  /**
   * Whether to use the primary color from the theme
   * @default false
   */
  primary?: boolean;
  /**
   * Whether to use the secondary color from the theme
   * @default false
   */
  secondary?: boolean;
  /**
   * Whether to center the text
   * @default false
   */
  center?: boolean;
  /**
   * Whether to make the text bold
   * This will override the variant's font weight
   */
  bold?: boolean;
  /**
   * Whether to make the text italic
   * @default false
   */
  italic?: boolean;
  /**
   * Whether to underline the text
   * @default false
   */
  underline?: boolean;
  /**
   * Whether to strike through the text
   * @default false
   */
  strikeThrough?: boolean;
  /**
   * Additional styles to apply to the text
   */
  style?: RNTextProps['style'];
}

/**
 * A text component that applies the app's typography and accessibility settings
 */
const Text: React.FC<TextProps> = ({
  variant = 'bodyMedium',
  primary = false,
  secondary = false,
  center = false,
  bold,
  italic = false,
  underline = false,
  strikeThrough = false,
  style,
  children,
  ...rest
}) => {
  const { colors, getTextStyle } = useAppTheme();
  
  // Get the base text style for the variant
  const variantStyle = getTextStyle(variant);
  
  // Determine text color
  let color = variantStyle.color;
  if (primary) color = colors.primary;
  if (secondary) color = colors.secondary;
  
  // Build the text style
  const textStyle = StyleSheet.flatten([
    variantStyle,
    {
      color,
      textAlign: center ? 'center' : 'auto',
      fontStyle: italic ? 'italic' : 'normal',
      textDecorationLine: [
        underline ? 'underline' : undefined,
        strikeThrough ? 'line-through' : undefined,
      ].filter(Boolean).join(' ') || 'none',
      fontWeight: bold ? 'bold' : variantStyle.fontWeight,
    },
    style,
  ]);

  return (
    <RNText
      style={textStyle}
      accessible={true}
      accessibilityRole="text"
      {...rest}
    >
      {children}
    </RNText>
  );
};

export default memo(Text);
