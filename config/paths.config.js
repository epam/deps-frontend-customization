const fs = require('fs')
const path = require('path')

const root = fs.realpathSync(process.cwd())
const config = path.resolve(root, 'config')
const packages = path.resolve(root, 'node_modules')
const src = path.resolve(root, 'src')
const dist = path.resolve(root, 'dist')
const publicDir = path.resolve(root, 'public')

module.exports = {
  root,
  dist,
  config: {
    root: config,
    jest: path.resolve(config, 'jest')
  },
  packages,
  app: {
    src,
    entry: path.resolve(src, 'index.js')
  },
  publicDir
}
