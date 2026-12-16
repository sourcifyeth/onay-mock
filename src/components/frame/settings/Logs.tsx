// The log of the app: what it did and what went wrong, in a file on this computer. Two variants:
// `lines` shows the file inside the app, and `buttons` only opens and copies it.
import { useState } from 'react'
import { logLines, reportText, type Level, type LogLine } from '../../../data/logs'
import { copyText } from '../../review/parts'
import type { AppState } from '../state'
import { BUTTON, Card, PageTitle, PLAIN, QUIET } from './parts'

const LEVEL: Record<Level, { dot: string; text: string; name: string }> = {
  info: { dot: 'bg-gray-300', text: 'text-gray-700', name: 'information' },
  warn: { dot: 'bg-amber-500', text: 'text-amber-800', name: 'warning' },
  error: { dot: 'bg-light-coral-600', text: 'text-light-coral-800', name: 'error' },
}

function Line({ line }: { line: LogLine }) {
  const { dot, text, name } = LEVEL[line.level]
  return (
    <li className="grid grid-cols-[8px_60px_70px_minmax(0,1fr)] items-baseline gap-x-2.5 py-1">
      <span className={`h-2 w-2 rounded-full ${dot}`} role="img" aria-label={name} title={name} />
      <span className="text-gray-400">{line.time}</span>
      <span className="text-gray-500">{line.from}</span>
      <span className={`break-words ${text}`}>
        {line.text}
        {line.times && (
          <span className="ml-1.5 rounded-full bg-gray-200 px-1.5 text-[10px] whitespace-nowrap text-gray-700">
            {line.times} times
          </span>
        )}
      </span>
    </li>
  )
}

function Lines({ lines }: { lines: LogLine[] }) {
  const days = [...new Set(lines.map((line) => line.day))]
  return (
    <div
      tabIndex={0}
      aria-label="The lines of the log"
      className="max-h-80 overflow-y-auto rounded-2xl bg-gray-50 px-4 pb-3 font-mono text-[11px] leading-relaxed ring-1 ring-gray-200"
    >
      {lines.length === 0 && <p className="pt-3 text-gray-500">No problem in the last 7 days.</p>}
      {/* the newest line comes first */}
      {days.toReversed().map((day) => (
        <section key={day}>
          <h4 className="sticky top-0 bg-gray-50 pt-3 pb-1 font-sans text-xs font-semibold text-gray-900">{day}</h4>
          <ul>
            {lines
              .filter((line) => line.day === day)
              .toReversed()
              .map((line) => (
                <Line key={`${line.time} ${line.text}`} line={line} />
              ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

function Filter({ problems, onChange }: { problems: boolean; onChange: (problems: boolean) => void }) {
  return (
    <span className="flex rounded-lg bg-gray-100 p-0.5">
      {[false, true].map((value) => (
        <button
          key={String(value)}
          aria-pressed={problems === value}
          onClick={() => onChange(value)}
          className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium ${
            problems === value ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-800'
          }`}
        >
          {value ? 'Problems' : 'All'}
        </button>
      ))}
    </span>
  )
}

export function Logs({ app }: { app: AppState }) {
  const [problems, setProblems] = useState(false)
  const [copied, setCopied] = useState(false)
  const [deleted, setDeleted] = useState(false)
  const [asking, setAsking] = useState(false)
  const all = deleted ? [] : logLines(app)
  const shown = problems ? all.filter((line) => line.level !== 'info') : all

  const buttons = (
    <div className="flex flex-wrap items-center gap-2.5">
      <button
        className={BUTTON}
        disabled={all.length === 0}
        onClick={async () => {
          await copyText(reportText(all))
          setCopied(true)
          window.setTimeout(() => setCopied(false), 1600)
        }}
      >
        {copied ? 'Copied' : 'Copy for a bug report'}
      </button>
      <button className={PLAIN}>Open the folder</button>
      <span className="ml-auto">
        {asking ? (
          <span className="flex items-baseline gap-3 text-xs text-gray-700">
            Delete all lines?
            <button
              className="cursor-pointer font-medium text-light-coral-700 hover:underline"
              onClick={() => {
                setDeleted(true)
                setAsking(false)
              }}
            >
              Delete
            </button>
            <button className={QUIET} onClick={() => setAsking(false)}>
              keep
            </button>
          </span>
        ) : (
          !deleted && (
            <button className={QUIET} onClick={() => setAsking(true)}>
              delete the log
            </button>
          )
        )}
      </span>
    </div>
  )

  return (
    <>
      <PageTitle title="Logs" />
      {app.logs === 'lines' ? (
        <Card title="Last 7 days" note={<Filter problems={problems} onChange={setProblems} />}>
          {deleted ? <p className="text-sm text-gray-600">The log is empty.</p> : <Lines lines={shown} />}
          <div className="pt-4">{buttons}</div>
        </Card>
      ) : (
        <Card>{buttons}</Card>
      )}
    </>
  )
}
