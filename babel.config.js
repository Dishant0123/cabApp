module.exports = {
  presets: ['module:@react-native/babel-preset'],

  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],

        alias: {
          '@app': './src/app',
          '@assets': './src/assets',
          '@components': './src/components',
          '@constants': './src/constants',
          '@features': './src/features',
          '@hooks': './src/hooks',
          '@services': './src/services',
          '@theme': './src/theme',
          '@utils': './src/utils',
          '@animations': './src/animations',
        },
      },
    ],
    'react-native-reanimated/plugin',
  ],
};