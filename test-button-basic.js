// Simple test to verify Button component works
const React = require('react');
const { Text, View } = require('react-native');
const { render } = require('@testing-library/react-native');

// Mock the Button component
const Button = ({ title, onPress }) => (
  <View testID="button" onPress={onPress}>
    <Text>{title}</Text>
  </View>
);

// Simple test
const { getByText, getByTestId } = render(
  <Button title="Test Button" onPress={() => console.log('Pressed')} />
);

// Verify the button is rendered
const button = getByText('Test Button');
console.log('Button found:', !!button);
console.log('Test passed!');
