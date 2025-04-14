var en = require('./en.json')
var de = require('./de.json')

const i18n = {
  translations: {
    en,
    de,
  },
  defaultLang: 'de',
  useBrowserDefault: true,
  languageDataStore: 'localStorage',
}

module.exports = i18n
