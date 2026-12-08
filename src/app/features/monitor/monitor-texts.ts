import { translatable } from '../../core/i18n/i18n';
import { MONITOR_DE } from './monitor-texts.de';
import { MONITOR_ES } from './monitor-texts.es';
import { MONITOR_FR } from './monitor-texts.fr';
import { MONITOR_PL } from './monitor-texts.pl';
import { MONITOR_RU } from './monitor-texts.ru';

/** Texts of the server monitor (prompt 046). English is the source. */
export const MONITOR_EN = {
  title: (connection: string) => `Server monitor: ${connection}`,
  reading: 'Reading …',
  refresh: 'Read again',
  interval: 'Read again every',
  byHand: 'by hand',
  seconds: (n: number) => `${n} s`,
  readAt: (time: string) => `read at ${time}`,
  filter: 'Filter the sessions',
  activeOnly: 'Only sessions that do something',
  sessions: 'Sessions',
  sessionCount: (count: string) => `Sessions: ${count}`,
  shown: (shown: number, of: number) => (shown === of ? `${of}` : `${shown} of ${of}`),
  cut: 'More sessions than are shown.',
  columns: {
    id: 'Id',
    user: 'User',
    database: 'Database',
    application: 'Application',
    client: 'Client',
    state: 'State',
    queryMs: 'Statement',
    txMs: 'Transaction',
    wait: 'Waits for',
    statement: 'Statement text',
  },
  sortBy: (column: string) => `Order by ${column}`,
  own: 'this app',
  ownHint: 'A session of this app',
  blocked: 'waits for another session',
  long: 'runs for a long time',
  blocking: 'Who blocks whom',
  noBlocking: 'No session waits for another one.',
  blockedBy: (ids: string) => `waits for ${ids}`,
  holds: (n: number) => (n === 1 ? 'holds up 1 session' : `holds up ${n} sessions`),
  selected: (id: string) => `Session ${id}`,
  noSelection: 'Choose a session to see its statement.',
  noStatement: '(the server shows no statement)',
  cancelQuery: 'Cancel its statement',
  terminate: 'End the session',
  readOnly: 'This connection only reads: it ends nothing.',
  cannotEndThis: 'This is the session the monitor asks with.',
  figures: {
    connections: 'Connections',
    transactions: 'Transactions/s',
    size: 'Database',
    uptime: 'Running for',
  },
  ofMax: (now: string, max: string) => `${now} of ${max}`,
  missing: (part: string, reason: string) => `Not readable (${part}): ${reason}`,
  parts: {
    sessions: 'sessions',
    locks: 'locks',
    transactions: 'transactions',
    figures: 'figures',
  },
  confirmCancel: 'Cancel the statement of this session?',
  confirmTerminate: 'End this session? What it has not committed is rolled back.',
  confirmDetails: (user: string, duration: string, statement: string) =>
    `User: ${user}\nRunning for: ${duration}\n\n${statement}`,
  yesCancel: 'Cancel the statement',
  yesTerminate: 'End the session',
  done: (id: string) => `Session ${id}: done.`,
  gone: (id: string) => `Session ${id} was gone already.`,
  unsupported: 'This database has no server to watch.',
  close: 'Close',
};

export type MonitorTexts = typeof MONITOR_EN;
export const MONITOR_TEXTS = translatable('monitor', MONITOR_EN, {
  de: MONITOR_DE,
  fr: MONITOR_FR,
  es: MONITOR_ES,
  pl: MONITOR_PL,
  ru: MONITOR_RU,
});
