module.exports = function(api) {
  api.cache(true);
  return {
    presets: [
      ['babel-preset-expo', {
        jsxRuntime: 'classic',
        jsxImportSource: 'react'
      }]
    ],
    plugins: [
      'react-native-reanimated/plugin',
      ['@babel/plugin-transform-runtime', {
        helpers: true,
        regenerator: true,
        useESModules: false
      }],
      ['@babel/plugin-transform-modules-commonjs', {
        strict: false,
        allowTopLevelThis: true,
        loose: true
      }],
      '@babel/plugin-proposal-export-namespace-from',
      '@babel/plugin-proposal-export-default-from',
      ['@babel/plugin-proposal-decorators', { legacy: true }],
      ['@babel/plugin-proposal-class-properties', { loose: true }]
    ]
  };
};
