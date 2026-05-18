# spinnerwheel-demo

A React + TypeScript spinner wheel component and demo app, structured as a
pnpm monorepo.

## Packages

- **`packages/spinner-wheel`** — `@firstform/spinnerwheel`, the publishable
  React component library (ESM + CJS + UMD, with bundled `.d.ts` types).
- **`packages/demo`** — the Vite React app that exercises the component and
  is deployed to GitHub Pages. Its `vite.config.ts` aliases
  `@firstform/spinnerwheel` to `packages/spinner-wheel/src`, so demo dev and
  builds pick up library source changes without a separate library build.

## Develop

```bash
pnpm install
pnpm --filter @spinnerwheel/demo dev    # http://127.0.0.1:4175
```

## Build

```bash
pnpm --filter @spinnerwheel/demo build           # packages/demo/dist
pnpm --filter @firstform/spinnerwheel build      # packages/spinner-wheel/dist
```

`typecheck` is available on both packages.

## Deploy

`.github/workflows/deploy.yml` builds `packages/demo` on every push to
`main` and publishes it to GitHub Pages.
