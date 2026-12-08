import type { TransferTexts } from './transfer-texts';

function pl(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  if (a === 1) return one;
  const m10 = a % 10;
  const m100 = a % 100;
  return m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? few : many;
}

export const TRANSFER_PL: TransferTexts = {
  title: 'Kopiuj tabele do innego połączenia',
  source: 'Z',
  sourceOf: (connection, schema) => `${connection} · ${schema}`,
  tables: 'Tabele',
  loadingTables: 'Odczytywanie tabel…',
  all: 'Wszystkie',
  none: 'Żadne',
  target: 'Do',
  targetConnection: 'Połączenie',
  noConnection: '(wybierz aktywne połączenie)',
  targetSchema: 'Schemat',
  options: 'Opcje',
  modes: {
    append: 'Dopisz wiersze do istniejącej tabeli',
    clear: 'Najpierw wyczyść istniejącą tabelę',
  },
  withKeys: 'Utwórz indeksy i klucze obce nowych tabel po zapisaniu wierszy',
  wholeTransaction: 'Każda tabela w jednej transakcji: wszystkie jej wiersze albo żaden',
  onErrors: {
    abort: 'Błędny wiersz przerywa transfer',
    skip: 'Błędny wiersz jest pomijany i zapisywany w pliku',
  },
  preview: 'Pokaż, co się stanie',
  back: 'Wstecz',
  problems: {
    noTarget: 'Wybierz miejsce docelowe dla tabel: aktywne połączenie.',
    noTables: 'Wybierz co najmniej jedną tabelę.',
    noSchema: 'Podaj schemat docelowy.',
    sameTable: 'Źródło i cel to ten sam schemat: tabeli nie można skopiować do samej siebie.',
  },
  plan: 'Co się stanie',
  table: 'Tabela',
  inTarget: 'W bazie docelowej',
  created: 'zostanie utworzona',
  exists: 'już istnieje',
  columnsHead: 'Kolumny',
  columnsCopied: (copied, of) => `${copied} z ${of}`,
  leftOut: (names) => `Brak w celu, pominięte: ${names}`,
  losses: 'Co zostanie utracone',
  noLosses: 'Konwersja typów nie powoduje utraty danych.',
  lossLine: (table, column, from, to) => `${table}.${column} (${from} → ${to})`,
  cycle: (names) =>
    `Te tabele odwołują się do siebie cyklicznie i zostaną skopiowane w podanej kolejności: ${names}. Przy kluczach obcych w celu część wierszy może zostać odrzucona.`,
  statements: (n) => `${n} ${pl(n, 'instrukcja', 'instrukcje', 'instrukcji')} w bazie docelowej`,
  run: 'Kopiuj',
  running: 'Kopiowanie…',
  progress: (table, index, of, rows) =>
    `Tabela ${index} z ${of}: ${table} – odczytano wierszy: ${rows}`,
  stop: 'Zatrzymaj',
  errorFileTitle: 'Plik na pominięte wiersze',
  report: 'Wynik',
  outcomes: {
    done: 'skopiowano',
    skipped: 'nie rozpoczęto',
    failed: 'błąd',
    stopped: 'zatrzymano',
    withGaps: 'skopiowano, część wierszy pominięto',
  },
  rows: 'Wiersze',
  rowsOf: (written, read) => `${written} z ${read}`,
  time: 'Czas',
  rolledBack: 'nic z tego nie zostało zachowane',
  partly: 'wcześniej zapisane dane pozostają',
  createdStays: 'tabela została utworzona i pozostaje w bazie',
  clearedStays: 'tabela została wcześniej wyczyszczona: jej dawne wiersze zniknęły',
  errorFile: 'zobacz plik błędów',
  afterErrors: 'Indeksy i klucze, których nie udało się utworzyć:',
  allDone: (rows) => `Gotowe: skopiowano wierszy: ${rows}.`,
  notAllDone: 'Nie wszystko zostało skopiowane: sprawdź tabelę.',
  cancel: 'Anuluj',
  close: 'Zamknij',
};
