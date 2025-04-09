// TODO: update typescript version in this package and then re-introduce codestyle again
// const { eslint } = require('@uzh-bf/code-style-react-ts')

module.exports = {
  // ...eslint,
  overrides: [
    {
      files: ['*.jsx,*.tsx,*.js,*.ts'],
    },
  ],
  extends: [
    // ...eslint.extends,
    'next',
    'next/core-web-vitals',
  ],
  rules: {
    // ...eslint.rules,
    '@next/next/no-img-element': 'off',
    'react/jsx-props-no-spreading': 'off',
    'react/require-default-props': 'off',
    'jsx-a11y/media-has-caption': 'off',
    '@next/next/no-sync-scripts': 'off',
  },
}
