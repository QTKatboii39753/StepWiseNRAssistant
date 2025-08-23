const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Enable Hermes for faster builds and better performance
config.transformer = {
  ...config.transformer,
  getTransformOptions: async () => ({
    transform: {
      experimentalImportSupport: false,
      inlineRequires: true,
    },
  }),
};

// Add support for more file extensions
config.resolver = {
  ...config.resolver,
  assetExts: [...config.resolver.assetExts, 'cjs', 'mjs', 'png', 'jpg', 'jpeg', 'gif'],
  sourceExts: [...config.resolver.sourceExts, 'jsx', 'js', 'ts', 'tsx', 'cjs', 'mjs', 'json'],
};

module.exports = config;
