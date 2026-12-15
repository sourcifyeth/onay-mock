# Onay mock

The user experience (UX) playground of Onay: a clickable mock of the app in the browser, with fake data and recorded data, and no keys. The app, the extension and the plan of record (`PLAN.md`) live in `sourcifyeth/onay`. Read `README.md` first: it explains the pages, the commands, the tools and the hosting. Keep it current when commands change.

## What this repo is

The one place of the Onay project where vibecoding is allowed. An idea gets its look here first, and the app takes its interface from the mock one feature at a time. No code of this repo ships in the app or in the extension.

## Layout

- `index.html`, `first.html`, `swap.html`, `frame.html`, `addresses.html`, `pastes.html`, `simulation.html`: the pages, each with its entry file in `src/`. `vite.config.ts` lists them. A new page needs an entry there, and an entry in `views.ts`, so that the first page (`index.html`) lists it with the date of its last change.
- `src/components/`: the React components. `review/` is the review page, `frame/` the app window, `address/` the address badges.
- `src/data/`: the data of the mock. `cases/real/` and `cases/app/` are files that the tools write, and `chains.json` too. Do not edit them by hand and do not format them (`.oxfmtrc.json` leaves them out).
- `tools/`: the scripts that make the data. `tools/cases/` and `tools/compare/` need a clone of `sourcifyeth/onay` (`ONAY_APP_DIR`, default `../onay/app`).
- `public/`: static files, among them the privacy policy of the extension and `_headers` for Cloudflare Pages.

## Rules

- Package manager is pnpm. Supply-chain guardrails are non-negotiable: `minimumReleaseAge` stays in `pnpm-workspace.yaml`, lifecycle scripts stay disabled, the lockfile is committed, and GitHub Actions are pinned to commit SHAs. Do not add dependencies casually. The tools take `ethers` and the Clear Signing library from the app, not from this repo.
- No secret enters this repo. The tools read their keys from the environment. A recorded case must hold no key and no private RPC address.
- UI style must match the Sourcify projects (sourcify.dev, verify.sourcify.dev, repo.sourcify.dev). The design tokens are in `src/index.css` (IBM Plex Sans/Mono, VT323, cerulean-blue #2b50aa, light-coral #ff858d).
- The mock follows the trust rule of the app: data that the app does not check on the machine is shown as the claim of its source, in words next to the value, and a value that the machine checked says so. The full rule is in the `CLAUDE.md` of `sourcifyeth/onay`.
- Write a comment only when it is necessary. Keep each comment short. Write it in ASD-STE100 Simplified Technical English: short sentences, active voice, simple tenses, and one topic for each sentence.
- The user tests interactive UIs by hand: deliver, then ask for feedback. No browser-driven tests.
- Prose style in docs: no em dashes, no hard-wrapped paragraphs (one paragraph = one line), expand acronyms on first use.
- Cloudflare Pages builds each push. Each pull request gets a preview address, so a change is public as soon as it is pushed.

## Commands

- `pnpm install`: install the packages.
- `pnpm dev`: run the mock (the comparison tool expects port 5199: `pnpm dev --port 5199`).
- `pnpm build`: type check and build into `dist/`.
- `pnpm typecheck`, `pnpm lint`, `pnpm format`, `pnpm format:check`: the checks that continuous integration runs.
