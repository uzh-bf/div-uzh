const fs = require("fs-extra")
const path = require("path")
exports.onPostBuild = () => {
  console.log("Copying locales")
  fs.copySync(
    path.join(__dirname, "/src/locales"),
    path.join(__dirname, "/public/locales")
  )
}

exports.onCreateNode = ({ node }) => {
  console.log(node.internal.type) //TODO for every tool in the json create a page!
}