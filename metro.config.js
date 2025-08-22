const { getDefaultConfig } = require('expo/metro-config');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

module.exports = (() => {
  // Add your custom configuration here
  // For example, you might want to add asset extensions:
  // config.resolver.assetExts.push('cjs');
  
  return config;
})();
