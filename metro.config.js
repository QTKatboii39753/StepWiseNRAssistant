const { getDefaultConfig } = require('@expo/metro-config');
const path = require('path');

const defaultConfig = getDefaultConfig(__dirname);

const config = {
  ...defaultConfig,
  transformer: {
    ...defaultConfig.transformer,
    getTransformOptions: async () => ({
      transform: {
        experimentalImportSupport: false,
        inlineRequires: true,
      },
    }),
    babelTransformerPath: require.resolve('react-native-svg-transformer'),
  },
  resolver: {
    ...defaultConfig.resolver,
    assetExts: [
      ...defaultConfig.resolver.assetExts.filter(ext => ext !== 'svg'),
      'cjs',
      'mjs',
      'json',
      'txt',
      'png',
      'jpg',
      'jpeg',
      'gif',
    ],
    sourceExts: [
      ...defaultConfig.resolver.sourceExts,
      'jsx',
      'js',
      'json',
      'ts',
      'tsx',
      'cjs',
      'mjs',
      'svg',
    ],
  },
  watchFolders: [
    ...defaultConfig.watchFolders,
    // Add any additional folders to watch
  ],
};

module.exports = config;
