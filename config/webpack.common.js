const path = require('path')
const CaseSensitivePathsPlugin = require('case-sensitive-paths-webpack-plugin')
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin')
const HtmlWebpackPlugin = require('html-webpack-plugin')
const MiniCssExtractPlugin = require('mini-css-extract-plugin')
const { ModuleFederationPlugin } = require('webpack').container
const dependencies = require('../package.json').dependencies
const paths = require('./paths.config')

const modulesToExpose = [
  'Field',
  'UserFeedback',
  'GlobalStyles',
  'GlobalMenu',
  'UserGuideDownloadButton',
  'ApplyFieldsGrouping',
  'GetApiUrl',
  'FieldLabel',
  'DownloadDropdownButton',
  'ShouldHideEmptyEdFields',
  'ExternalPages',
  'StartTourButton'
]

const moduleFederationPlugins = modulesToExpose.map(
  (moduleName) => (
    new ModuleFederationPlugin({
      name: moduleName,
      exposes: {
        [`./${moduleName}`]: `./src/${moduleName}/${moduleName}`
      },
      shared: {
        ...dependencies,
        react: {
          requiredVersion: dependencies.react,
          singleton: true
        },
        'react-dom': {
          requiredVersion: dependencies['react-dom'],
          singleton: true
        }
      }
    })
  )
)

const cssLoaders = [
  MiniCssExtractPlugin.loader,
  {
    loader: require.resolve('css-loader'),
    options: {
      importLoaders: 1
    }
  },
  {
    loader: require.resolve('postcss-loader'),
    options: {
      postcssOptions: {
        plugins: [
          'postcss-preset-env',
          'postcss-flexbugs-fixes'
        ]
      }
    }
  }
]

module.exports = {
  entry: paths.app.entry,
  output: {
    path: paths.dist,
    publicPath: 'auto'
  },
  resolve: {
    extensions: ['.js', '.jsx'],
    alias: {
      '@': paths.app.src,
      '~': paths.root
    }
  },
  module: {
    rules: [
      {
        test: /\.js(x?)$/,
        exclude: /node_modules/,
        loader: 'babel-loader',
        options: require('./.babelrc.js')
      },
      {
        test: /\.css$/,
        use: cssLoaders
      },
      {
        test: /\.less$/,
        use: [
          ...cssLoaders,
          {
            loader: 'less-loader',
            options: {
              lessOptions: {
                javascriptEnabled: true
              }
            }
          }
        ]
      },
      {
        test: /\.svg$/i,
        use: ['@svgr/webpack'],
        issuer: /\.(js|ts)x?$/
      },
      {
        test: /\.(woff(2)?|eot|ttf|otf|)$/,
        type: 'asset/inline'
      },
      {
        exclude: [/\.(e)?js(x?)$/, /\.(c|le)ss$/, /\.html$/, /\.svg$/i, /\.(woff(2)?|eot|ttf|otf|)$/],
        type: 'asset/resource'
      }
    ]
  },
  plugins: [
    ...moduleFederationPlugins,
    new ModuleFederationPlugin({
      name: 'exportPoint',
      exposes: {
        './exportPoint': './src/exportPoint'
      },
      shared: {
        ...dependencies,
        react: {
          requiredVersion: dependencies.react,
          singleton: true
        },
        'react-dom': {
          requiredVersion: dependencies['react-dom'],
          singleton: true
        }
      }
    }),
    new MiniCssExtractPlugin({
      filename: '[name].css'
    }),
    new CaseSensitivePathsPlugin(),
    new HtmlWebpackPlugin({
      template: path.resolve(paths.publicDir, 'index.html')
    }),
    new CssMinimizerPlugin({
      minimizerOptions: {
        preset: [
          'default',
          {
            discardComments: {
              removeAll: true
            }
          }
        ]
      }
    })
  ]
}
