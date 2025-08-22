import React from 'react';
import { render } from '@testing-library/react-native';
import Button from '../components/Button';

describe('Button', () => {
  it('renders with the correct title', () => {
    const { getByText } = render(
      <Button title="Test Button" onPress={() => {}} />
    );
    
    expect(getByText('Test Button')).toBeTruthy();
  });

  it('calls onPress when pressed', () => {
    const onPressMock = jest.fn();
    const { getByText } = render(
      <Button title="Press Me" onPress={onPressMock} />
    );
    
    const button = getByText('Press Me');
    button.props.onPress();
    
    expect(onPressMock).toHaveBeenCalled();
  });
});
