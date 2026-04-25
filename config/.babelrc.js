const plugins = [
  [
    'babel-plugin-styled-components',
    {
      pure: true
    }
  ]
]

module.exports = {
  plugins,
  presets: [
    [
      '@babel/preset-env',
      {
        useBuiltIns: 'usage',
        corejs: 3
      }
    ],
    [
      '@babel/preset-react',
      {
        runtime: 'classic'
      }
    ]
  ]
}
