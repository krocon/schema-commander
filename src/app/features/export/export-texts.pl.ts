import type { Translation } from '../../core/i18n/i18n';
import type { EXPORT_EN } from './export-texts';

const pl = (n: number, one: string, few: string, many: string): string => {
  const a = Math.abs(n);
  if (a === 1) return one;
  const m10 = a % 10;
  const m100 = a % 100;
  return m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? few : many;
};

export const EXPORT_PL: Translation<typeof EXPORT_EN> = {
  title: 'Eksportuj',
  format: 'Format',
  delimiter: 'Separator',
  comma: 'Przecinek',
  semicolon: 'Średnik',
  tab: 'Tabulator',
  pipe: 'Kreska pionowa',
  nullAs: 'NULL jako',
  empty: 'puste',
  rowsPerInsert: 'Wiersze na INSERT',
  table: 'Tabela',
  header: 'Wiersz nagłówka',
  crlf: 'Koniec linii CR LF',
  bom: 'UTF-8 z BOM (dla Excela)',
  gzip: 'gzip',
  rerun: 'Uruchom instrukcję ponownie (wszystkie wiersze, bezpośrednio z serwera)',
  columns: 'Kolumny',
  all: 'wszystkie',
  none: 'żadne',
  preview: 'Podgląd pierwszych wierszy',
  saveAs: 'Zapisz jako…',
  whatQuery: (name) => `${name}: wszystkie wiersze, bezpośrednio z serwera`,
  whatSelected: (name) => `${name}: zaznaczone wiersze wyniku`,
  whatRows: (name, rows) => `${name}: ${rows} ${pl(rows, 'wiersz', 'wiersze', 'wierszy')} wyniku`,
  defaultTable: 'nazwa_tabeli',
  saveDialogFailed: 'Nie udało się otworzyć okna zapisu.',
  formats: {
    csv: 'CSV',
    tsv: 'TSV (tabulator)',
    xlsx: 'Excel (.xlsx)',
    json: 'JSON',
    ndjson: 'NDJSON (jeden obiekt na linię)',
    insert: 'Skrypt INSERT',
    markdown: 'Tabela Markdown',
    html: 'Tabela HTML',
  },
  progress: (name, rows) => `Eksport do ${name}: liczba wierszy: ${rows}…`,
  done: (name, n, rows, size) =>
    `Wyeksportowano ${rows} ${pl(n, 'wiersz', 'wiersze', 'wierszy')} do ${name} (${size})`,
  truncated: ' – Excel nie przyjmuje więcej wierszy, reszta została pominięta',
  cutCells: (n, cells) => ` – skrócono ${cells} ${pl(n, 'komórkę', 'komórki', 'komórek')}`,
  cancelled: (name) => `Eksport do ${name} anulowany; nie zapisano żadnego pliku.`,
  failed: (name, why) => `Eksport do ${name} nie powiódł się: ${why}`,
};
