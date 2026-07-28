module.exports = {
  root: true,

  extends: ['@react-native', 'plugin:prettier/recommended'],

  rules: {
    'prettier/prettier': 'error',
    'react/react-in-jsx-scope': 'off',
  },
};