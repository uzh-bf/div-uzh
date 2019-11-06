export function cleanupURL(text) {
  return text.replace(/[^a-zA-Z0-9-_]/g, '') //should be used in the gatsby-node.js page creation logic
}