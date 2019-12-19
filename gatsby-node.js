global.XMLHttpRequest = require("xmlhttprequest").XMLHttpRequest;
const fs = require("fs-extra")
const path = require("path")
const data = require("./src/data/tools.json")

exports.onPostBuild = () => {
  console.log("Copying locales")
  fs.copySync(
    path.join(__dirname, "/src/locales"),
    path.join(__dirname, "/public/locales")
  )
}

exports.createPages = ({ actions }) => {
  const { createPage } = actions;
  const template = path.resolve('./src/templates/tool.js')
  
  data.forEach(tool => {
    // gatsby-node.js can not use ES6 because node doesn't yet support it. This logic is taken from src/lib/urlCleaner
    var path = tool.name.replace(/[^a-zA-Z0-9-_]/g, ''); 
    createPage({
      path,
      component: template,
      context: tool,
    })    
  });
}