const { eslint } = require('@uzh-bf/code-style-react-ts')

module.exports = {
  ...eslint,
  extends: [...eslint.extends, 'next', 'next/core-web-vitals'],
}
