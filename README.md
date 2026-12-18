# rspack: `importModule` hangs when it activates a lazy re-export of a built barrel

```sh
npm install
npm run build   # never finishes on @rspack/core 2.4.0-beta.0
```

`import-module-loader.cjs` runs on `src/index.js` and calls `this.importModule()` twice, one after the other:

1. `src/use-bar.js` imports `{ bar }` from `src/barrel.js`. The barrel is side-effect-free (`"sideEffects": false` in `package.json`), so lazy barrel builds only `bar.js`. This call resolves.
2. `src/use-foo.js` imports `{ foo }` from the same barrel, which is already built. This activates the lazy `foo.js` re-export. This call never resolves, so `rspack build` never finishes.

Expected: the build finishes and `node dist/main.js` prints `barfoo`.

On @rspack/core 2.3.7 the first call already fails with `Cannot find module './bar.js'`, a different lazy barrel bug that 2.4.0-beta.0 no longer has.
# rspack-import-module-lazy-barrel-hang
