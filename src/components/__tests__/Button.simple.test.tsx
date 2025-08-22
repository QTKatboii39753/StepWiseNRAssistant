import 'react-native';
import React from 'react';
import renderer from 'react-test-renderer';
import { ThemeProvider } from '../../theme/ThemeProvider';
import Button from '../Button';

describe('Button Component', () => {
  it('renders correctly', () => {
    const tree = renderer.create(
      <ThemeProvider>
        <Button title="Test Button" onPress={() => {}} />
      </ThemeProvider>
    ).toJSON();
    expect(tree).toMatchSnapshot();
  });
});
