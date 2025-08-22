import React from 'react';
import renderer from 'react-test-renderer';
import Button from '../Button';

// Simple test that doesn't require any additional setup
describe('Button Snapshot', () => {
  it('renders correctly', () => {
    // Create a simple test renderer tree
    const tree = renderer.create(
      <Button 
        title="Test Button" 
        onPress={() => {}} 
        variant="primary"
      />
    ).toJSON();
    
    // This will create a snapshot file on first run
    // and compare against it on subsequent runs
    expect(tree).toMatchSnapshot();
  });
});
