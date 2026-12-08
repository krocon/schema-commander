import type { Translation } from '../../core/i18n/i18n';
import type { FIND_EN } from './find-texts';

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

export const FIND_PL: Translation<typeof FIND_EN> = {
  bar: 'Szukaj w wyniku',
  field: 'Szukaj',
  placeholder: 'Szukaj w wyniku',
  caseSensitive: 'Rozróżniaj wielkość liter',
  wholeWord: 'Całe słowo',
  regex: 'Wyrażenie regularne',
  inColumn: 'Szukaj w',
  allColumns: 'Wszystkie kolumny',
  previous: 'Poprzednie trafienie',
  next: 'Następne trafienie',
  close: 'Zamknij wyszukiwanie',
  none: 'Brak trafień',
  hits: (n) => `${n} ${plStr(n, 'trafienie', 'trafienia', 'trafień')}`,
  hitOf: (at, n) => `${at} z ${n}`,
  counting: (n) => `dotąd ${n} ${plStr(n, 'trafienie', 'trafienia', 'trafień')}…`,
  manyHits: (kept) =>
    plStr(
      kept,
      'Zaznaczane i odwiedzane jest tylko pierwsze trafienie.',
      `Zaznaczane i odwiedzane są tylko pierwsze ${kept} trafienia.`,
      `Zaznaczanych i odwiedzanych jest tylko pierwszych ${kept} trafień.`,
    ),
  badPattern: (why) => `Nieprawidłowe wyrażenie regularne: ${why}`,
  row: 'Wiersz',
  goToRow: 'Przejdź do wiersza',
  go: 'Przejdź',
  noOther: 'Poniżej w tej kolumnie nie ma żadnej innej wartości.',
  noNull: 'Poniżej w tej kolumnie nie ma wartości NULL.',
  noCursor: 'Najpierw wybierz komórkę.',
  noResult: 'Brak wyniku do przeszukania.',
  columns: 'Kolumny',
  columnsTitle: 'Kolumny wyniku',
  columnFilter: 'Filtruj kolumny',
  columnList: 'Kolumny',
  shown: 'Widoczna',
  pinned: 'Przypięta',
  showColumn: (name) => `Pokaż ${name}`,
  pinColumn: (name) => `Przypnij ${name} po lewej`,
  moveUp: (name) => `Przesuń ${name} do przodu`,
  moveDown: (name) => `Przesuń ${name} do tyłu`,
  jump: 'Przejdź do kolumny',
  showAll: 'Pokaż wszystkie',
  fit: 'Dopasuj wszystkie szerokości',
  reset: 'Resetuj',
  done: 'Zamknij',
  hint: 'Enter przechodzi do kolumny; Alt+↑/↓ ją przesuwa.',
  noColumns: 'Żadna kolumna nie pasuje.',
  columnCount: (shown, all) =>
    `${shown} z ${all} ${pl(shown, 'widoczna', 'widoczne', 'widocznych')}`,
};
