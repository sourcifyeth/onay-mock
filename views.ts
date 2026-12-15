// The views of the mock for its first page: each page, with the date and the subject of the last
// commit that changed one of its files. The files of a page are its HTML file and all that its
// entry file imports. Git gives the dates when the dev server starts and when the build runs.
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { dirname, relative, resolve } from 'node:path'
import type { Plugin } from 'vite'

/** one view, as the first page shows it. `updated` is an ISO date. Null: git gave no date. */
export type View = { path: string; title: string; about: string; updated: string | null; change: string | null }
/** the commit of this build. Null: git gave none. */
export type Build = { commit: string; date: string } | null

/** `file` is the path in the repo. `path` is the path on the site. */
const PAGES: { file: string; path: string; title: string; about: string }[] = [
  {
    file: 'swap.html',
    path: 'swap.html',
    title: 'Review page',
    about:
      'What the user sees for one request: the simulation, the transaction, the contract and the site. The cases are real transactions and signature requests from Ethereum mainnet.',
  },
  {
    file: 'frame.html',
    path: 'frame.html',
    title: 'App window',
    about: 'The window of the app: the tab row, the home page, one tab for each request, and the settings.',
  },
  {
    file: 'addresses.html',
    path: 'addresses.html',
    title: 'Addresses',
    about:
      'The gallery of the address badges, the address card and the address poisoning warning, with the variants that were compared.',
  },
  {
    file: 'pastes.html',
    path: 'pastes.html',
    title: 'Requests to paste',
    about:
      'Test requests for the paste page of the app, on chains other than Ethereum Mainnet. Each one has a button that copies it.',
  },
  {
    file: 'simulation.html',
    path: 'simulation.html',
    title: 'Simulation step',
    about: 'The card of the simulation step alone, in each of its cases.',
  },
  {
    file: 'first.html',
    path: 'first.html',
    title: 'First mock',
    about: 'The first mock, from before the review page. A request goes through the checks step by step.',
  },
  {
    file: 'public/privacy.html',
    path: 'privacy.html',
    title: 'Privacy policy',
    about: 'The privacy policy of the Onay browser extension.',
  },
]

const isFile = (path: string) => existsSync(path) && statSync(path).isFile()

/** the file that a relative import names */
function resolveImport(from: string, name: string): string | null {
  const base = resolve(dirname(from), name)
  return [base, `${base}.ts`, `${base}.tsx`, `${base}/index.ts`, `${base}/index.tsx`].find(isFile) ?? null
}

/** the files and folders that a source file reads: its relative imports, and the folders of its `import.meta.glob` */
function importsOf(file: string): string[] {
  if (!/\.(ts|tsx)$/.test(file)) return []
  const text = readFileSync(file, 'utf8')
  const found: string[] = []
  for (const match of text.matchAll(/(?:from|import)\s*['"](\.[^'"]+)['"]/g)) {
    const target = resolveImport(file, match[1])
    if (target) found.push(target)
  }
  for (const match of text.matchAll(/import\.meta\.glob(?:<[^(]*>)?\(\s*['"](\.[^'"]+)['"]/g)) {
    // the part before the first `*` is a folder, or the whole pattern is one file
    const pattern = match[1]
    const fixed = pattern.includes('*') ? pattern.slice(0, pattern.lastIndexOf('/', pattern.indexOf('*'))) : pattern
    const target = resolve(dirname(file), fixed)
    if (existsSync(target)) found.push(target)
  }
  return found
}

/** the HTML file of a page, and each file that its entry files import, as paths in the repo */
export function filesOf(root: string, page: string): string[] {
  const html = resolve(root, page)
  const seen = new Set<string>([html])
  const queue: string[] = []
  for (const match of readFileSync(html, 'utf8').matchAll(/<script[^>]+src="\/([^"]+)"/g)) {
    queue.push(resolve(root, match[1]))
  }
  while (queue.length > 0) {
    const file = queue.pop() as string
    if (seen.has(file) || !existsSync(file)) continue
    seen.add(file)
    if (statSync(file).isFile()) queue.push(...importsOf(file))
  }
  return [...seen].map((file) => relative(root, file)).sort()
}

const git = (root: string, args: string[], timeout = 15_000) =>
  execFileSync('git', args, { cwd: root, encoding: 'utf8', timeout, stdio: ['ignore', 'pipe', 'ignore'] }).trim()

/**
 * True if the clone has its whole history. A host can clone only the last commit, and then each
 * file seems to change in that commit. With `fetch`, the rest of the history is fetched first.
 */
function hasHistory(root: string, fetch: boolean): boolean {
  try {
    if (git(root, ['rev-parse', '--is-shallow-repository']) !== 'true') return true
    if (!fetch) return false
    git(root, ['fetch', '--unshallow', '--quiet'], 90_000)
    return git(root, ['rev-parse', '--is-shallow-repository']) !== 'true'
  } catch {
    return false
  }
}

/** the views with their dates, and the commit of the build. `fetch`: get the history if the clone has only a part. */
export function readViews(root: string, fetch: boolean): { views: View[]; build: Build } {
  const dated = hasHistory(root, fetch)
  const views = PAGES.map(({ file, path, title, about }): View => {
    const view = { path, title, about, updated: null, change: null }
    if (!dated) return view
    try {
      const [updated, change] = git(root, ['log', '-1', '--format=%cI%x09%s', '--', ...filesOf(root, file)]).split('\t')
      return updated ? { ...view, updated, change: change ?? null } : view
    } catch {
      return view
    }
  })
  let build: Build = null
  try {
    const [commit, date] = git(root, ['log', '-1', '--format=%h%x09%cI']).split('\t')
    if (commit && date) build = { commit, date }
  } catch {
    // no git here: the page shows no commit
  }
  return { views, build }
}

const ID = 'virtual:views'

/** gives the module `virtual:views` to the first page */
export function viewsPlugin(root: string): Plugin {
  let fetch = false
  return {
    name: 'onay-mock-views',
    configResolved(config) {
      fetch = config.command === 'build'
    },
    resolveId: (id) => (id === ID ? `\0${ID}` : null),
    load(id) {
      if (id !== `\0${ID}`) return null
      const { views, build } = readViews(root, fetch)
      return `export const views = ${JSON.stringify(views)}\nexport const build = ${JSON.stringify(build)}\n`
    },
  }
}
