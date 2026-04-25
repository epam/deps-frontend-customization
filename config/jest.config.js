const path = require('path')
const paths = require('./paths.config')

module.exports = {
  rootDir: paths.root,
  roots: [
    paths.app.src
  ],
  coverageThreshold: {
    global: {
      branches: 10,
      functions: 42,
      lines: 50,
      statements: 60
    }
  },
  collectCoverageFrom: [
    '<rootDir>/src/**/*.{js,jsx}',
    '!<rootDir>/src/**/index.js',
    '!<rootDir>/src/mocks/**'
  ],
  setupFilesAfterEnv: [
    path.resolve(paths.config.jest, 'enzyme.setup.js'),
    path.resolve(paths.config.jest, 'styled.setup.js'),
    path.resolve(paths.config.jest, 'jest.overrides.js'),
    path.resolve(paths.config.jest, 'jestDom.setup.js')
  ],
  testEnvironment: 'jsdom',
  transform: {
    '^(?!.*\\.(js|jsx|css|json)$)': path.resolve(paths.config.jest, 'emptyTransform.js'),
    '\\.(js|jsx)$': [
      'babel-jest',
      {
        configFile: path.resolve(paths.config.root, 'jest.babelrc.js')
      }
    ]
  },
  moduleDirectories: [
    'node_modules',
    'src'
  ],
  moduleNameMapper: {
    '@/(.*)$': path.join(paths.app.src, '/$1')
  },
  transformIgnorePatterns: [
    '[/\\\\]node_modules[/\\\\].+\\(?!(antd)\\).(js|jsx)$'
  ],
  snapshotSerializers: [
    'enzyme-to-json/serializer'
  ]
}
