// Simple test script to verify Button component
const React = require('react');
const { render } = require('react-testing-library');
const { ThemeProvider } = require('./src/theme/ThemeProvider');
const Button = require('./src/components/Button').default;

// Simple test of the Button component
const TestApp = () => (
  <ThemeProvider>
    <Button title="Test Button" onPress={() => console.log('Button pressed')} />
  </ThemeProvider>
);

// Render the test component
const { getByText } = render(<TestApp />);

// Verify the button is rendered
const button = getByText('Test Button');
console.log('Button found:', !!button);

// Verify button styles
console.log('Button styles:', button.props.style);
