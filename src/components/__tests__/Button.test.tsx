import React from 'react';
import { create } from 'react-test-renderer';
import { ThemeProvider } from '../../theme/ThemeProvider';
import Button from '../Button';

describe('Button', () => {
  const onPressMock = jest.fn();
  
  const renderButton = (props = {}) => {
    return create(
      <ThemeProvider>
        <Button 
          title="Test Button" 
          onPress={onPressMock} 
          {...props} 
        />
      </ThemeProvider>
    );
  };

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly with default props', () => {
    const tree = renderButton().toJSON();
    expect(tree).toMatchSnapshot();
  });

  it('calls onPress when pressed', () => {
    const tree = renderButton();
    const button = tree.root.findByProps({ testID: 'button' });
    button.props.onPress();
    expect(onPressMock).toHaveBeenCalled();
  });

  it('does not call onPress when disabled', () => {
    const tree = renderButton({ disabled: true });
    const button = tree.root.findByProps({ testID: 'button' });
    button.props.onPress();
    expect(onPressMock).not.toHaveBeenCalled();
  });

  it('shows loading indicator when loading is true', () => {
    const tree = renderButton({ 
      loading: true,
      title: 'Loading Button' 
    });
    
    const button = tree.root.findByProps({ testID: 'button' });
    const activityIndicator = button.findByProps({ testID: 'activity-indicator' });
    expect(activityIndicator).toBeTruthy();
  });

  it('applies correct styles for different variants', () => {
    const primaryTree = renderButton({
      testID: 'test-button',
      title: 'Variant Test',
      variant: 'primary' as const,
    });
    
    const primaryButton = primaryTree.root.findByProps({ testID: 'test-button' });
    const primaryBgColor = primaryButton.props.style.backgroundColor;
    
    // Test secondary variant
    const secondaryTree = renderButton({
      testID: 'test-button',
      title: 'Variant Test',
      variant: 'secondary' as const,
    });
    
    const secondaryButton = secondaryTree.root.findByProps({ testID: 'test-button' });
    const secondaryBgColor = secondaryButton.props.style.backgroundColor;
    
    expect(primaryBgColor).not.toBe(secondaryBgColor);
  });
});
