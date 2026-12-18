module.exports = async function () {
  const bar = await this.importModule(require.resolve('./src/use-bar.js'))
  const foo = await this.importModule(require.resolve('./src/use-foo.js'))
  return `console.log(${JSON.stringify(bar.default + foo.default)})`
}
