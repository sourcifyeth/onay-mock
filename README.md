# Onay mock

The user experience (UX) playground of [Onay](https://github.com/sourcifyeth/onay), a local signing companion that gives every transaction a second, independent check before the wallet signs. This repo is a clickable mock of the app in the browser. It shows fake data and recorded data, and it holds no keys. It is the one place of the project where quick code is allowed: an idea gets its look here first, and the app takes its interface from the mock one feature at a time.

The app, the browser extension and the plan live in [sourcifyeth/onay](https://github.com/sourcifyeth/onay). Feedback on the mock goes into the [issues of this repo](https://github.com/sourcifyeth/onay-mock/issues).

## Pages

The mock is a Vite, React and TypeScript app with no server. Each page is one HTML file at the root.

- `index.html`: the first page, the list of the views. Each view shows the date and the subject of the last commit that changed one of its files. `views.ts` at the root names the views and reads the dates from git when the dev server starts and when the build runs. The files of a view are its HTML file and all that its entry file imports. If the clone has only a part of the history, the build fetches the rest first; if that fails, the page shows no dates.
- `first.html`: the first mock. A request goes through the checks step by step (chain data, source code, profile, simulation), and the page has a first settings page.
- `swap.html`: the review page. It shows cases: real transactions from Ethereum mainnet, and signature requests that are rebuilt from the transaction that used the signature.
- `frame.html`: the app window, with the tab row, the home page, one tab for each request, and the settings. A link can ask for a state with `?state=` (`ready`, `first`, `pairing`, `limited`, `failed`, `done`), and `?open=about` opens the About section of the settings. Its sidebar plays the site that sends a request, the wallet that answers, and the state of the machine.
- `addresses.html`: the gallery of the address badges, the address card and the address poisoning warning.
- `pastes.html`: test requests to paste into the app ("Check a request yourself"), on chains other than Ethereum Mainnet. The requests are in `src/data/pastes.ts`.
- `simulation.html`: the simulation step alone, as a page to share.
- `privacy.html`: the privacy policy of the Onay browser extension, a static file in `public/`.

## Run and build

The package manager is [pnpm](https://pnpm.io), in the version of the `packageManager` field in `package.json`. Node.js is version 22 (`.node-version`).

```
pnpm install
pnpm dev
```

- `pnpm dev` runs the mock with Vite. The comparison tool expects it on port 5199: `pnpm dev --port 5199`.
- `pnpm build` checks the types and builds the pages into `dist/`.
- `pnpm typecheck` checks the types only.
- `pnpm lint` runs oxlint.
- `pnpm format` formats the files with oxfmt, and `pnpm format:check` only checks them.

Continuous integration (`.github/workflows/ci.yml`) runs the install with the frozen lockfile, the format check, the type check, the build and the lint on each pull request and on each push to `main`.

## Tools

The scripts in `tools/` make the data of the mock. They read their keys from the environment and never from a file of this repo. They keep the answers of the network in `tools/compare/.cache/`, which git ignores.

- `node tools/chains/pull.mjs` reads the chain file of Sourcify from GitHub and writes `src/data/chains.json`, the chains in the settings of the app window.
- `node tools/cases/make.mjs [case id ...]` makes the data file of each case in `src/data/cases/real/` from the chain and the public services. `tools/cases/definitions.mjs` lists the cases. It needs `DRPC_API_KEY`, `ETHERSCAN_API_KEY` and `BLOCKSCOUT_PRO_API_KEY`.
- `node tools/compare/run.mjs [case id ...]` runs the page of the app on the request of each case, with the chain as it was at the block of the case, and compares the text of the page of the app with the text of the mock. It needs `DRPC_API_KEY` and `ETHERSCAN_API_KEY`, both dev servers (the app on port 1420, the mock on port 5199), and a headless Chromium with `playwright-core`, which are not packages of this repo (`PLAYWRIGHT_DIR`, `CHROME_BIN`). The texts, the screenshots and the differences go to `tools/compare/.out/`. With `--adopt` it also writes the values that only a run of the app gives into `src/data/cases/app/`, and the mock lays them over the case.

The case tool and the comparison tool need a clone of [sourcifyeth/onay](https://github.com/sourcifyeth/onay) with its packages installed. They load the `ethers` package and the Clear Signing library from the `app` folder of that clone, so that this repo does not carry them. The environment variable `ONAY_APP_DIR` gives the path of that `app` folder. Without it, the tools look for a clone next to this repo, at `../onay/app`. The comparison tool also loads modules of the app through the dev server of the app (`pnpm --filter app dev` in the clone).

## Hosting

[Cloudflare Pages](https://developers.cloudflare.com/pages/) builds and hosts the mock through its Git integration. No token and no deploy workflow are in this repo. Each push to `main` builds the production site. Each pull request from a branch of this repo gets its own preview address, and Cloudflare shows the result as a check on the pull request. A pull request from a fork gets no preview. Cloudflare adds the header `X-Robots-Tag: noindex` to each preview, so search engines do not list previews. `public/_headers` sets the other response headers.

The Pages project is set up by hand in the Cloudflare dashboard, with these settings:

1. Workers & Pages, Create application, Pages, Import an existing Git repository. The Cloudflare GitHub App needs access to the `onay-mock` repository.
2. Project name `onay-mock`, production branch `main`, framework preset None, build command `pnpm install --frozen-lockfile && pnpm build`, build output directory `dist`, root directory empty.
3. Environment variables for production and preview: `PNPM_VERSION` with the version of the `packageManager` field in `package.json` (the build image ignores that field), and `SKIP_DEPENDENCY_INSTALL` = `1`, so that the only install is the one of the build command, with the frozen lockfile. The build image reads the Node.js version from `.node-version`.

When the pnpm version in `package.json` changes, change `PNPM_VERSION` in the Pages project too.

The build uses relative paths for its files (`base: './'` in `vite.config.ts`), so it works at the root of a domain and under a path.

## License

[GPL-3.0-only](LICENSE).
