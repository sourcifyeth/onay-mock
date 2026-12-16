// The log lines of the mock, as the app would write them to its file. A line names an endpoint by
// its host only. It holds no key, no address, no site and nothing of a request.
import { hostFor } from '../components/frame/chains'
import type { AppState } from '../components/frame/state'

export type Level = 'info' | 'warn' | 'error'

export interface LogLine {
  day: string
  time: string
  level: Level
  /** the part of the app that wrote the line */
  from: 'app' | 'helios' | 'rpc' | 'browser' | 'lists' | 'explorers' | 'review'
  text: string
  /** how many times the same line came, if more than once */
  times?: number
}

const YESTERDAY = '15 December 2026'
const TODAY = '16 December 2026'

const line = (
  day: string,
  time: string,
  level: Level,
  from: LogLine['from'],
  text: string,
  times?: number,
): LogLine => ({
  day,
  time,
  level,
  from,
  text,
  times,
})

const noNetwork = (host: string) =>
  `failed to resolve initial latest block: error sending request for ${host}: dns error: failed to lookup address information`

const BEFORE: LogLine[] = [
  line(YESTERDAY, '17:20:04', 'info', 'app', 'Onay 0.4.0 starts · macOS 26.1 · arm64'),
  line(YESTERDAY, '17:20:04', 'info', 'browser', 'the link to the browser listens'),
  line(YESTERDAY, '17:20:07', 'info', 'helios', 'Ethereum Mainnet · in sync after 2.9 s'),
  line(YESTERDAY, '17:20:08', 'warn', 'lists', 'raw.githubusercontent.com answered 404 for the Uniswap list of Hoodi'),
  line(YESTERDAY, '17:41:33', 'info', 'review', 'a transaction on Ethereum Mainnet · 6 checks passed · 8.2 s'),
  line(YESTERDAY, '17:41:35', 'warn', 'explorers', 'api.etherscan.io · HTTP 429 · rate limit', 3),
  line(YESTERDAY, '18:02:50', 'info', 'app', 'Onay closes'),
  line(TODAY, '08:58:11', 'info', 'app', 'Onay 0.4.0 starts · macOS 26.1 · arm64'),
  line(TODAY, '08:58:11', 'info', 'browser', 'the link to the browser listens'),
  line(TODAY, '08:58:12', 'info', 'browser', 'Chrome connected · paired'),
]

const failed = (host: string): LogLine[] => [
  line(TODAY, '08:58:13', 'error', 'helios', `Ethereum Mainnet · ${noNetwork(host)}`),
  line(TODAY, '08:58:28', 'info', 'helios', 'Ethereum Mainnet · Onay tries again, after 15 s'),
  line(TODAY, '08:58:28', 'error', 'helios', `Ethereum Mainnet · ${noNetwork(host)}`, 2),
]

/** the lines of the file, the oldest first, for the state of the machine that the mock shows */
export function logLines(app: AppState): LogLine[] {
  const { chain } = app
  const host = hostFor(1, app)
  if (chain === 'failed') return [...BEFORE, ...failed(host)]
  if (chain === 'syncing') return BEFORE
  return [
    ...BEFORE,
    ...failed(host),
    line(TODAY, '08:59:28', 'info', 'helios', 'Ethereum Mainnet · in sync after 3.4 s'),
    line(TODAY, '09:12:40', 'info', 'review', 'a message on Ethereum Mainnet · 5 checks passed · 3.1 s'),
    ...(chain === 'limited'
      ? [line(TODAY, '09:15:02', 'error', 'rpc', `Ethereum Mainnet · ${host} · HTTP 429 · rate limit`, 14)]
      : []),
  ]
}

/** the text that "Copy for a bug report" gives */
export const reportText = (lines: LogLine[]) =>
  [
    'Onay 0.4.0 · macOS 26.1 · arm64',
    ...lines.map(
      ({ day, time, level, from, text, times }) =>
        `${day} ${time} ${level.padEnd(5)} ${from} · ${text}${times ? ` (${times} times)` : ''}`,
    ),
  ].join('\n')
