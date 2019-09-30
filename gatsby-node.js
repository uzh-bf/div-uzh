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
  const {createPage } = actions;
  const template = path.resolve('./src/pages/templates/tool.js')
  
  data.forEach(tool => {
    var path = tool.name.replace(/[^a-zA-Z0-9-_]/g, ''); // TODO replace with centralized method from lib
    createPage({
      path,
      component: template,
      context: tool,
    })    
  });
}