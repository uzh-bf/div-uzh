const path = require('path')
const dataTools = require('./src/data/tools/tools.json')
const dataMedia = require('./src/data/media/media.json')

exports.createPages = ({ actions }) => {
  const { createPage } = actions
  const templateTool = path.resolve('./src/templates/tool.js')
  const templateMedia = path.resolve('./src/templates/media.js')

  dataTools.forEach((tool) => {
    // gatsby-node.js can not use ES6 because node doesn't yet support it. This logic is taken from src/lib/urlCleaner
    let path = tool.name.replace(/[^a-zA-Z0-9-_]/g, '').toLowerCase()

    createPage({
      path,
      component: templateTool,
      context: tool,
    })
  })

  dataMedia.forEach((media) => {
    // gatsby-node.js can not use ES6 because node doesn't yet support it. This logic is taken from src/lib/urlCleaner
    let path = media.name.replace(/[^a-zA-Z0-9-_]/g, '').toLowerCase()
    if (path !== 'uzhicons') {
      // für den Custom Tile keine extra Seite generieren
      createPage({
        path,
        component: templateMedia,
        context: media,
      })
    }
  })
}
