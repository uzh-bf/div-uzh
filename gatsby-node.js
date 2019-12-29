const path = require("path")
const dataTools = require("./src/data/tools.json")
const dataMedia = require("./src/data/media.json")

exports.createPages = ({ actions }) => {
  const { createPage } = actions
  const template = path.resolve("./src/templates/tool.js")

  dataTools.forEach(tool => {
    // gatsby-node.js can not use ES6 because node doesn't yet support it. This logic is taken from src/lib/urlCleaner
    var path = tool.name.replace(/[^a-zA-Z0-9-_]/g, "")
    createPage({
      path,
      component: template,
      context: tool,
    })
  })

  dataMedia.forEach(tool => {
    // gatsby-node.js can not use ES6 because node doesn't yet support it. This logic is taken from src/lib/urlCleaner
    var path = tool.name.replace(/[^a-zA-Z0-9-_]/g, "")
    createPage({
      path,
      component: template,
      context: tool,
    })
  })
}