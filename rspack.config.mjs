export default {
  mode: 'development',
  entry: './src/index.js',
  module: {
    rules: [{ test: /index\.js$/, loader: './import-module-loader.cjs' }],
  },
}
