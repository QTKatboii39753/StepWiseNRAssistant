import 'react-native';
import React from 'react';
import renderer from 'react-test-renderer';
import { ThemeProvider } from '../../theme/ThemeProvider';
import Button from '../Button';

// Mock the ThemeProvider to avoid context issues in tests
const MockThemeProvider = ({ children }: { children: React.ReactNode }) => (
  <ThemeProvider>
    {children}
  </ThemeProvider>
);

describe('Button Component', () => {
  it('renders correctly with default props', () => {
    const tree = renderer.create(
      <MockThemeProvider>
        <Button title="Test Button" onPress={() => {}} />
      </MockThemeProvider>
    ).toJSON();
    
    expect(tree).toMatchSnapshot();
  });

  it('calls onPress when pressed', () => {
    const onPressMock = jest.fn();
    const component = renderer.create(
      <MockThemeProvider>
        <Button title="Press Me" onPress={onPressMock} />
      </MockThemeProvider>
    );

    // Find the button and simulate press
    const button = component.root.findByProps({ testID: 'button' });
    button.props.onPress();

    expect(onPressMock).toHaveBeenCalled();
  });

  it('shows loading state when loading prop is true', () => {
    const component = renderer.create(
      <MockThemeProvider>
        <Button title="Loading" onPress={() => {}} loading={true} />
      </MockThemeProvider>
    );

    // Should find the activity indicator
    const activityIndicator = component.root.findByProps({ testID: 'activity-indicator' });
    expect(activityIndicator).toBeTruthy();
  });
});
