import type { Translation } from '../../core/i18n/i18n';
import type { EXPORT_EN } from './export-texts';

const ru = (n: number, one: string, few: string, many: string): string => {
  const a = Math.abs(n);
  const m10 = a % 10;
  const m100 = a % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
};

export const EXPORT_RU: Translation<typeof EXPORT_EN> = {
  title: 'Экспорт',
  format: 'Формат',
  delimiter: 'Разделитель',
  comma: 'Запятая',
  semicolon: 'Точка с запятой',
  tab: 'Табуляция',
  pipe: 'Вертикальная черта',
  nullAs: 'NULL как',
  empty: 'пусто',
  rowsPerInsert: 'Строк на INSERT',
  table: 'Таблица',
  header: 'Строка заголовка',
  crlf: 'Окончание строки CR LF',
  bom: 'UTF-8 с BOM (для Excel)',
  gzip: 'gzip',
  rerun: 'Выполнить инструкцию заново (все строки напрямую с сервера)',
  columns: 'Столбцы',
  all: 'все',
  none: 'ни одного',
  preview: 'Предпросмотр первых строк',
  saveAs: 'Сохранить как…',
  whatQuery: (name) => `${name}: все строки напрямую с сервера`,
  whatSelected: (name) => `${name}: выделенные строки результата`,
  whatRows: (name, rows) => `${name}: ${rows} ${ru(rows, 'строка', 'строки', 'строк')} результата`,
  defaultTable: 'tablica',
  saveDialogFailed: 'Не удалось открыть диалог сохранения.',
  formats: {
    csv: 'CSV',
    tsv: 'TSV (табуляция)',
    xlsx: 'Excel (.xlsx)',
    json: 'JSON',
    ndjson: 'NDJSON (по одному объекту в строке)',
    insert: 'Скрипт INSERT',
    markdown: 'Таблица Markdown',
    html: 'Таблица HTML',
  },
  progress: (name, rows) => `Экспорт в ${name}: строк — ${rows}…`,
  done: (name, n, rows, size) =>
    `${rows} ${ru(n, 'строка экспортирована', 'строки экспортированы', 'строк экспортировано')} в ${name} (${size})`,
  truncated: ' — Excel не поддерживает больше строк, остаток опущен',
  cutCells: (n, cells) =>
    ` — ${cells} ${ru(n, 'ячейка обрезана', 'ячейки обрезаны', 'ячеек обрезано')}`,
  cancelled: (name) => `Экспорт в ${name} отменён; файл не записан.`,
  failed: (name, why) => `Сбой экспорта в ${name}: ${why}`,
};
