import type { Translation } from '../../core/i18n/i18n';
import type { RESULTS_EN } from './results-texts';

const digits = (s: string) => {
  const d = String(s).replace(/\D/g, '');
  return d ? Number(d) : 0;
};

const ru = (n: number, one: string, few: string, many: string) => {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
};

export const RESULTS_RU: Translation<typeof RESULTS_EN> = {
  loadingRows: 'Загрузка строк…',
  formats: {
    tsv: 'TSV (для электронных таблиц)',
    csv: 'CSV',
    json: 'JSON',
    markdown: 'Таблица Markdown',
    html: 'Таблица HTML',
    insert: 'Инструкции INSERT',
    inlist: 'IN (…) — список по первому столбцу',
    where: 'Условие WHERE',
    values: 'Значения первого столбца',
  },
  bigCopyQuestion: (rows, cells) =>
    `Скопировать ${rows} ${ru(digits(rows), 'строку', 'строки', 'строк')} (${cells} ${ru(digits(cells), 'ячейку', 'ячейки', 'ячеек')}) в буфер обмена? Это может занять время и потребовать много памяти.`,
  copied: (n, rows, format) =>
    `${ru(n, `Скопирована ${rows} строка`, `Скопированы ${rows} строки`, `Скопировано ${rows} строк`)} (${format})`,
  tablePlaceholder: 'имя_таблицы',
  bigCopyTitle: 'Большой объём для копирования',
  copy: 'Копировать',
  copying: 'Копирование…',
  copyCancelled: 'Копирование отменено.',
  tooLarge: 'Слишком много для буфера обмена (более 256 МБ текста). Выберите меньше.',
  notCopied: (reason) => `Не скопировано: ${reason}`,
  copiedText: 'Скопировано.',
};
