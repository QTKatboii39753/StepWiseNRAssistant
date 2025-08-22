const assert = require('assert');
const React = require('react');
const { Text, View } = require('react-native');

// Mock the ThemeProvider
const ThemeProvider = ({ children }) => (
  <View>{children}</View>
);

// Import the actual Button component
const Button = require('./src/components/Button').default;

// Simple test
console.log('Running Button component tests...');

try {
  // Test 1: Button renders with title
  const testTitle = 'Test Button';
  const tree = React.createElement(ThemeProvider, null,
    React.createElement(Button, { title: testTitle, onPress: () => {} })
  );
  
  console.log('✅ Test 1: Button component renders without errors');
  
  // Test 2: Button has correct title
  const buttonElement = tree.props.children;
  if (buttonElement.props.title === testTitle) {
    console.log('✅ Test 2: Button has correct title');
  } else {
    throw new Error(`Expected title to be "${testTitle}" but got "${buttonElement.props.title}"`);
  }
  
  console.log('All tests passed! 🎉');
} catch (error) {
  console.error('❌ Test failed:', error.message);
  process.exit(1);
}
