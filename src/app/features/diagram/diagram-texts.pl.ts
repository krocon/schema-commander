import type { Translation } from '../../core/i18n/i18n';
import type { DIAGRAM_EN } from './diagram-texts';

const pl = (count: number, one: string, few: string, many: string): string => {
  const a = Math.abs(count);
  if (a === 1) return one;
  const m10 = a % 10;
  const m100 = a % 100;
  return m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? few : many;
};

const n = (count: number, one: string, few: string, many: string) =>
  `${count.toLocaleString('pl')} ${pl(count, one, few, many)}`;

export const DIAGRAM_PL: Translation<typeof DIAGRAM_EN> = {
  title: (schema) => `Diagram schematu ${schema}`,
  titleTable: (table) => `Diagram wokół ${table}`,
  loading: 'Odczytywanie schematu…',
  failed: (why) => `Nie udało się odczytać schematu: ${why}`,
  empty: 'Ten schemat nie ma żadnych tabel.',
  search: 'Znajdź tabelę',
  detail: 'Pokaż',
  detailNames: 'tylko nazwy',
  detailKeys: 'klucze',
  detailAll: 'wszystkie kolumny',
  depth: 'Sąsiedzi do',
  depthN: (depth) => `${depth} ${pl(depth, 'klucz', 'klucze', 'kluczy')} dalej`,
  zoomIn: 'Powiększ',
  zoomOut: 'Pomniejsz',
  fit: 'Pokaż wszystko',
  arrange: 'Ułóż ponownie',
  tables: 'Tabele',
  relations: 'Relacje',
  noRelations: 'Brak relacji na tym diagramie.',
  openData: 'Otwórz dane',
  details: 'Szczegóły',
  remove: 'Usuń z diagramu',
  add: 'Dodaj tabelę',
  addChoose: '– wybierz –',
  addNeighbours: 'Dodaj sąsiadujące tabele',
  saveSvg: 'Zapisz jako SVG…',
  copyMermaid: 'Kopiuj jako Mermaid',
  copyDbml: 'Kopiuj jako DBML',
  copied: 'Skopiowano.',
  saved: (file) => `Zapisano jako ${file}.`,
  saveFailed: 'Nie udało się zapisać pliku.',
  close: 'Zamknij',
  drawing: (tables, relations) =>
    `${n(tables, 'tabela', 'tabele', 'tabel')}, ${n(relations, 'relacja', 'relacje', 'relacji')}`,
  drawingLabel: (tables, relations) =>
    `Diagram: ${n(tables, 'tabela', 'tabele', 'tabel')} i ${n(relations, 'relacja', 'relacje', 'relacji')}; lista obok zawiera to samo`,
  limited: (shown, all) =>
    `Schemat zawiera ${n(all, 'tabelę', 'tabele', 'tabel')}; wyświetlono ${shown} z największą liczbą relacji. Dodaj pozostałe z listy.`,
  cut: 'Schemat ma więcej tabel, niż diagram może wczytać.',
  outside: (count) =>
    `${count} ${pl(
      count,
      'relacja prowadzi poza ten schemat i nie jest rysowana',
      'relacje prowadzą poza ten schemat i nie są rysowane',
      'relacji prowadzi poza ten schemat i nie jest rysowanych',
    )}.`,
  pointsTo: (columns, table, refColumns) => `${columns} → ${table} (${refColumns})`,
  pointedFrom: (table, columns, refColumns) => `${table} (${columns}) → ${refColumns}`,
  one: 'dokładnie jeden',
  zeroOrOne: 'co najwyżej jeden',
  many: 'wiele',
  virtual: 'zdefiniowana tutaj, nie w bazie danych',
};
