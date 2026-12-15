// The first page of the mock: each view with a link, what it shows, and when it changed last.
import { build, views } from 'virtual:views'
import { OnayLogo } from './OnayLogo'

const REPO = 'https://github.com/sourcifyeth/onay-mock'

/** "15 December 2026", in UTC, so that each reader sees the same day */
const dayText = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

/** the path as the site shows it: "/swap" */
const shownPath = (path: string) => `/${path.replace(/\.html$/, '')}`

export function IndexPage() {
  return (
    <div className="min-h-screen bg-[#f3f6fb] pb-16 font-sans text-gray-900">
      <header className="mx-auto max-w-[880px] px-6 pt-10 pb-7">
        <p className="flex items-center gap-3">
          <OnayLogo height={28} still />
          <span className="rounded-md bg-[#0d1424] px-2 py-0.5 font-mono text-[11px] text-slate-200">mock</span>
        </p>
        <h1 className="pt-4 text-2xl font-semibold text-gray-900">The views of the Onay mock</h1>
        <p className="max-w-[720px] pt-2 text-sm leading-relaxed text-gray-600">
          Onay gives each transaction a second, independent check before the wallet signs. An idea gets its look here
          first, with made-up or recorded data, and the app takes it from here. The code is in{' '}
          <a href={REPO} className="font-medium text-cerulean-blue-600 hover:underline">
            sourcifyeth/onay-mock
          </a>
          .
        </p>
      </header>

      <main className="mx-auto max-w-[880px] px-6">
        <ul className="flex flex-col gap-3">
          {views.map((view) => (
            <li key={view.path}>
              <a
                href={view.path}
                className="group block rounded-2xl bg-white px-6 py-5 shadow-[0_10px_30px_-18px_rgba(7,30,82,0.25)] ring-1 ring-gray-200 hover:ring-cerulean-blue-400"
              >
                <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <span className="flex flex-wrap items-baseline gap-x-3">
                    <span className="text-lg font-semibold text-gray-900 group-hover:text-cerulean-blue-600">
                      {view.title}
                    </span>
                    <span className="font-mono text-xs text-gray-500">{shownPath(view.path)}</span>
                  </span>
                  {view.updated && (
                    <span className="text-xs whitespace-nowrap text-gray-500">
                      Last updated{' '}
                      <time dateTime={view.updated} className="font-medium text-gray-900">
                        {dayText(view.updated)}
                      </time>
                    </span>
                  )}
                </span>
                <span className="block pt-1.5 text-sm leading-relaxed text-gray-600">{view.about}</span>
                {view.change && (
                  <span className="block pt-2 text-xs leading-snug text-gray-500">
                    Last change: <span className="text-gray-700">{view.change}</span>
                  </span>
                )}
              </a>
            </li>
          ))}
        </ul>
        {build && (
          <p className="pt-6 text-xs text-gray-500">
            This build is from the commit{' '}
            <a href={`${REPO}/commit/${build.commit}`} className="font-mono text-cerulean-blue-600 hover:underline">
              {build.commit}
            </a>{' '}
            of {dayText(build.date)}.
          </p>
        )}
      </main>
    </div>
  )
}
