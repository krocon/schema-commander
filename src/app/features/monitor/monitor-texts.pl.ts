import type { MonitorTexts } from './monitor-texts';

function pl(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  if (a === 1) return one;
  const mod10 = a % 10;
  const mod100 = a % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

export const MONITOR_PL: MonitorTexts = {
  title: (connection) => `Monitor serwera: ${connection}`,
  reading: 'Odczytywanie…',
  refresh: 'Odczytaj ponownie',
  interval: 'Odczytuj ponownie co',
  byHand: 'ręcznie',
  seconds: (n) => `${n} s`,
  readAt: (time) => `odczytano o ${time}`,
  filter: 'Filtruj sesje',
  activeOnly: 'Tylko aktywne sesje',
  sessions: 'Sesje',
  sessionCount: (count) => `Sesje: ${count}`,
  shown: (shown, of) => (shown === of ? `${of}` : `${shown} z ${of}`),
  cut: 'Jest więcej sesji, niż pokazano.',
  columns: {
    id: 'Id',
    user: 'Użytkownik',
    database: 'Baza danych',
    application: 'Aplikacja',
    client: 'Klient',
    state: 'Stan',
    queryMs: 'Instrukcja',
    txMs: 'Transakcja',
    wait: 'Czeka na',
    statement: 'Treść instrukcji',
  },
  sortBy: (column) => `Sortuj według: ${column}`,
  own: 'ta aplikacja',
  ownHint: 'Sesja tej aplikacji',
  blocked: 'czeka na inną sesję',
  long: 'działa od dłuższego czasu',
  blocking: 'Kto kogo blokuje',
  noBlocking: 'Żadna sesja nie czeka na inną.',
  blockedBy: (ids) => `czeka na ${ids}`,
  holds: (n) => `blokuje ${n} ${pl(n, 'sesję', 'sesje', 'sesji')}`,
  selected: (id) => `Sesja ${id}`,
  noSelection: 'Wybierz sesję, aby zobaczyć jej instrukcję.',
  noStatement: '(serwer nie pokazuje żadnej instrukcji)',
  cancelQuery: 'Anuluj jej instrukcję',
  terminate: 'Zakończ sesję',
  readOnly: 'To połączenie jest tylko do odczytu: niczego nie kończy.',
  cannotEndThis: 'To jest sesja, z której korzysta monitor.',
  figures: {
    connections: 'Połączenia',
    transactions: 'Transakcje/s',
    size: 'Baza danych',
    uptime: 'Czas działania',
  },
  ofMax: (now, max) => `${now} z ${max}`,
  missing: (part, reason) => `Nie można odczytać (${part}): ${reason}`,
  parts: {
    sessions: 'sesje',
    locks: 'blokady',
    transactions: 'transakcje',
    figures: 'wskaźniki',
  },
  confirmCancel: 'Anulować instrukcję tej sesji?',
  confirmTerminate: 'Zakończyć tę sesję? Niezatwierdzone zmiany zostaną wycofane.',
  confirmDetails: (user, duration, statement) =>
    `Użytkownik: ${user}\nCzas działania: ${duration}\n\n${statement}`,
  yesCancel: 'Anuluj instrukcję',
  yesTerminate: 'Zakończ sesję',
  done: (id) => `Sesja ${id}: gotowe.`,
  gone: (id) => `Sesja ${id} była już zakończona.`,
  unsupported: 'Ta baza danych nie ma serwera do monitorowania.',
  close: 'Zamknij',
};
