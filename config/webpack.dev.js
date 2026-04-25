const { merge } = require('webpack-merge')
const paths = require('./paths.config')
const common = require('./webpack.common.js')

module.exports = merge(common, {
  mode: 'development',
  devtool: 'eval-source-map',
  devServer: {
    static: {
      directory: paths.publicDir
    },
    historyApiFallback: true,
    open: true,
    port: '3000',
    headers: { 'Access-Control-Allow-Origin': '*' }
  }
})
