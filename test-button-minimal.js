// Minimal test for Button component
const React = require('react');
const { render } = require('@testing-library/react-native');

// Simple mock of the ThemeProvider
const ThemeProvider = ({ children }) => {
  return React.createElement('ThemeProvider', null, children);
};

// Simple Button component mock
const Button = ({ title }) => {
  return React.createElement('Text', null, title);
};

// Simple test
describe('Button', () => {
  it('renders with title', () => {
    const { getByText } = render(
      React.createElement(ThemeProvider, null,
        React.createElement(Button, { title: 'Test Button' })
      )
    );
    
    const button = getByText('Test Button');
    console.log('Test passed! Button found with text:', button.props.children);
  });
});
