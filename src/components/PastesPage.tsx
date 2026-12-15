// A page of test requests for the paste page of the app ("Check a request yourself"). Each request
// has a button that copies it.
import { useState } from 'react'
import { PASTES, type Paste } from '../data/pastes'
import { OnayLogo } from './OnayLogo'

async function copy(text: string) {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text)
  const area = document.createElement('textarea')
  area.value = text
  area.style.position = 'fixed'
  area.style.opacity = '0'
  document.body.append(area)
  area.select()
  document.execCommand('copy')
  area.remove()
}

function PasteCard({ paste }: { paste: Paste }) {
  const [copied, setCopied] = useState(false)
  return (
    <li
      id={paste.id}
      className="rounded-2xl bg-white px-6 py-5 shadow-[0_10px_30px_-18px_rgba(7,30,82,0.25)] ring-1 ring-gray-200"
    >
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <p className="min-w-0">
          <span className="rounded-md bg-[#f1f5fc] px-2 py-0.5 text-xs font-medium text-gray-800 ring-1 ring-[#dbe4f5]">
            {paste.chain}
          </span>
          <span className="block pt-2 text-base font-semibold text-gray-900">{paste.what}</span>
        </p>
        <button
          onClick={async () => {
            await copy(paste.text)
            setCopied(true)
            window.setTimeout(() => setCopied(false), 1600)
          }}
          className="cursor-pointer rounded-lg bg-cerulean-blue-600 px-3.5 py-1.5 text-sm font-medium text-white hover:bg-cerulean-blue-700"
        >
          {copied ? 'Copied' : 'Copy request'}
        </button>
      </div>
      {paste.note && <p className="pt-2 text-sm leading-relaxed text-gray-600">{paste.note}</p>}
      <pre className="mt-3 max-h-40 overflow-auto rounded-lg bg-[#f6f8fc] px-3 py-2.5 font-mono text-xs leading-relaxed break-all whitespace-pre-wrap text-gray-800 ring-1 ring-gray-200 select-all">
        {paste.text}
      </pre>
    </li>
  )
}

export function PastesPage() {
  return (
    <div className="min-h-screen bg-[#f3f6fb] pb-16 font-sans text-gray-900">
      <header className="mx-auto max-w-[880px] px-6 pt-10 pb-7">
        <p className="flex items-center gap-3">
          <a href="/" aria-label="The views of the Onay mock">
            <OnayLogo height={28} still />
          </a>
          <span className="rounded-md bg-[#0d1424] px-2 py-0.5 font-mono text-[11px] text-slate-200">mock</span>
        </p>
        <h1 className="pt-4 text-2xl font-semibold text-gray-900">Requests to paste into the app</h1>
        <p className="max-w-[720px] pt-2 text-sm leading-relaxed text-gray-600">
          Test requests for the Onay app, on chains other than Ethereum Mainnet. Copy one, open "Check a request
          yourself" on the home page of the app, paste it, and choose "Check".
        </p>
        <p className="max-w-[720px] pt-2 text-sm leading-relaxed text-gray-600">
          Each request names a well-known public account as the sender. The app only checks a request: it holds no keys,
          so it signs nothing and sends nothing. The calls go to real contracts, and each one ran with no error on 11
          December 2026.
        </p>
      </header>
      <main className="mx-auto max-w-[880px] px-6">
        <ul className="flex flex-col gap-3">
          {PASTES.map((paste) => (
            <PasteCard key={paste.id} paste={paste} />
          ))}
        </ul>
      </main>
    </div>
  )
}
