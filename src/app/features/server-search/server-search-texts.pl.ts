import type { Translation } from '../../core/i18n/i18n';
import type { SERVER_SEARCH_EN } from './server-search-texts';

const pl = (count: number, one: string, few: string, many: string) => {
  const abs = Math.abs(count);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (abs === 1) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
};

const n = (count: number, one: string, few: string, many: string) =>
  `${count.toLocaleString('pl')} ${pl(count, one, few, many)}`;

const digits = (s: string) => {
  const d = String(s).replace(/\D/g, '');
  return d ? Number(d) : 0;
};

export const SERVER_SEARCH_PL: Translation<typeof SERVER_SEARCH_EN> = {
  title: 'Szukaj na serwerze',
  titleTable: (table) => `Szukaj w ${table}`,
  text: 'Tekst',
  mode: 'Dopasowanie',
  contains: 'zawiera',
  exact: 'jest dokładnie',
  regex: 'wyrażenie regularne',
  caseSensitive: 'Uwzględniaj wielkość liter',
  where: 'Szukaj w',
  data: 'Wiersze tabel',
  sources:
    'Definicje (widoki, procedury, wyzwalacze, ograniczenia CHECK, wartości domyślne, komentarze)',
  names: 'Nazwy obiektów',
  columns: 'Kolumny',
  columnsText: 'teksty',
  columnsNumbers: 'teksty i liczby',
  columnsAll: 'wszystko oprócz danych binarnych',
  schemas: 'Schematy',
  allSchemas: 'brak zaznaczonych: wszystkie',
  maxHits: 'Wyniki na tabelę',
  timeout: 'Sekundy na tabelę (0: bez limitu)',
  skipOver: 'Pomiń tabele mające więcej wierszy niż (0: żadna)',
  readOnly: 'Wyszukiwanie tylko odczytuje dane – tabela po tabeli.',
  guarded: 'To połączenie jest chronione: wyszukiwanie odczytuje każdą dozwoloną tabelę.',
  start: 'Szukaj',
  stop: 'Zatrzymaj',
  close: 'Zamknij',
  copy: 'Kopiuj wyniki',
  copied: 'Wyniki skopiowane.',
  preparing: 'Odczytywanie tabel…',
  progress: (done, total, table) =>
    `Tabela ${done.toLocaleString('pl')} z ${total.toLocaleString('pl')}: ${table}`,
  found: (rows, sources) =>
    `Znaleziono ${n(rows, 'wiersz', 'wiersze', 'wierszy')}, ${n(sources, 'definicję', 'definicje', 'definicji')}.`,
  stopped: 'Zatrzymano.',
  lost: 'Utracono połączenie.',
  moreSources: 'Więcej definicji zawiera ten tekst, niż zostało wyświetlonych.',
  leftOut: (count) => `Pominięto ${n(count, 'tabelę', 'tabele', 'tabel')}.`,
  failed: (why) => `Wyszukiwanie nie powiodło się: ${why}`,
  rowsHeading: 'Wiersze',
  sourcesHeading: 'Definicje',
  skippedHeading: 'Pominięte',
  more: 'więcej wierszy',
  openRows: 'Pokaż wiersze',
  openRowsOf: (table, column) => `Pokaż wiersze tabeli ${table}, w których ${column} zawiera tekst`,
  openDefinition: 'Pokaż definicję',
  openDefinitionOf: (name) => `Pokaż definicję obiektu ${name}`,
  line: (line) => `linia ${line}`,
  anyColumn: '(nieznana kolumna)',
  kinds: {
    view: 'Widok',
    matview: 'Widok zmaterializowany',
    routine: 'Procedura',
    trigger: 'Wyzwalacz',
    check: 'Ograniczenie CHECK',
    default: 'Wartość domyślna',
    comment: 'Komentarz',
    table: 'Tabela',
    name: 'Nazwa',
  },
  skipLarge: (rows) => `około ${rows} ${digits(rows) === 1 ? 'wiersza' : 'wierszy'}`,
  skipNoColumns: 'brak kolumny przeszukiwanego typu',
  skipTimeout: 'trwało zbyt długo',
  nothing: 'Nic nie znaleziono.',
  notConnected: 'Najpierw otwórz połączenie.',
};
