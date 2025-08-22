// Mock React Native components and modules
jest.mock('react-native', () => {
  const RN = jest.requireActual('react-native');
  
  // Mock any specific React Native components you're using
  return {
    ...RN,
    StyleSheet: {
      ...RN.StyleSheet,
      create: (styles) => styles, // Simplify style creation for tests
    },
  };
});

// Mock React Navigation
jest.mock('@react-navigation/native', () => ({
  ...jest.requireActual('@react-navigation/native'),
  useNavigation: () => ({
    navigate: jest.fn(),
  }),
}));
