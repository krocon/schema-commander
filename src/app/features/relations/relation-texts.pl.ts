import type { Translation } from '../../core/i18n/i18n';
import type { RELATION_EN } from './relation-texts';

function pl(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  if (a === 1) return one;
  const mod10 = a % 10;
  const mod100 = a % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

function plStr(n: string, one: string, few: string, many: string): string {
  const num = Number(String(n).replace(/[\s,.\u00a0\u202f]/g, ''));
  return Number.isFinite(num) ? pl(num, one, few, many) : many;
}

export const RELATION_PL: Translation<typeof RELATION_EN> = {
  onlyTables: 'Relacje można śledzić w tabeli otwartej z drzewa schematu („Otwórz dane”).',
  noCatalog: 'Nie udało się odczytać kluczy obcych tabeli.',
  noRow: 'Najpierw wybierz komórkę.',
  noKeys: (table) => `${table} nie ma żadnego klucza obcego.`,
  noIncoming: (table) => `Żadna tabela nie wskazuje na ${table}.`,
  nullKey: 'Klucz ma tutaj wartość NULL: na nic nie wskazuje.',
  longKey: 'Klucz jest bardzo długim tekstem: nie można przejść do niego stąd.',
  cut: (n) =>
    pl(
      n,
      'Zaznaczono zbyt wiele wierszy: śledzony jest tylko pierwszy klucz.',
      `Zaznaczono zbyt wiele wierszy: śledzone są tylko pierwsze ${n} różne klucze.`,
      `Zaznaczono zbyt wiele wierszy: śledzonych jest tylko pierwszych ${n} różnych kluczy.`,
    ),
  path: 'Ścieżka',
  back: 'Wstecz',
  forward: 'Dalej',
  keyFilter: (columns, n) => `${columns}: ${n} ${pl(n, 'klucz', 'klucze', 'kluczy')}`,
  dropKeys: 'Pokaż całą tabelę',
  forwardTitle: (table) => `${table} wskazuje na`,
  backwardTitle: (table) => `Do ${table} odwołuje się`,
  listLabel: 'Relacje',
  own: 'własna',
  nothingThere: 'NULL',
  count: 'Policz',
  countAll: 'Policz wszystkie',
  counting: '…',
  countFailed: '?',
  rows: (n) => `${n} ${plStr(n, 'wiersz', 'wiersze', 'wierszy')}`,
  openHere: 'Otwórz',
  openTab: 'Otwórz w nowej karcie',
  close: 'Zamknij',
  peekTitle: (table) => `${table}`,
  peekNone: 'Żaden wiersz nie ma tego klucza.',
  peekMore: (n) =>
    pl(
      n,
      'Pokazano pierwszy wiersz.',
      `Pokazano pierwsze ${n} wiersze.`,
      `Pokazano pierwszych ${n} wierszy.`,
    ),
  rowN: (n) => `Wiersz ${n}`,
  nullValue: 'NULL',
  column: 'Kolumna',
  value: 'Wartość',
  defineTitle: (table) => `Relacje tabeli ${table}`,
  defineIntro:
    'Gdy baza danych nie definiuje klucza obcego, wskaż tutaj, na co wskazuje kolumna. Zapisywane dla tego połączenia.',
  fromColumn: 'Kolumna',
  toSchema: 'Schemat',
  toTable: 'Tabela',
  toColumn: 'Kolumna docelowa',
  offers: 'Odgadnięte z nazwy',
  add: 'Dodaj',
  missing: 'Wymagane są tabela i kolumna.',
  yours: 'Twoje relacje dla tej tabeli',
  noneYet: 'Jeszcze brak.',
  remove: (text) => `Usuń ${text}`,
};
