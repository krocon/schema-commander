import type { TransferTexts } from './transfer-texts';

function ru(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  const m10 = a % 10;
  const m100 = a % 100;
  if (m10 === 1 && m100 !== 11) return one;
  return m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? few : many;
}

export const TRANSFER_RU: TransferTexts = {
  title: 'Копировать таблицы в другое подключение',
  source: 'Откуда',
  sourceOf: (connection, schema) => `${connection} · ${schema}`,
  tables: 'Таблицы',
  loadingTables: 'Чтение таблиц…',
  all: 'Все',
  none: 'Ни одной',
  target: 'Куда',
  targetConnection: 'Подключение',
  noConnection: '(выберите активное подключение)',
  targetSchema: 'Схема',
  options: 'Параметры',
  modes: {
    append: 'Добавить строки в существующую таблицу',
    clear: 'Сначала очистить существующую таблицу',
  },
  withKeys: 'Создать индексы и внешние ключи новых таблиц после переноса строк',
  wholeTransaction: 'Каждая таблица в одной транзакции: все её строки или ни одной',
  onErrors: {
    abort: 'Ошибка в строке прерывает перенос',
    skip: 'Строка с ошибкой пропускается и записывается в файл',
  },
  preview: 'Показать, что произойдёт',
  back: 'Назад',
  problems: {
    noTarget: 'Выберите, куда копировать таблицы: активное подключение.',
    noTables: 'Выберите хотя бы одну таблицу.',
    noSchema: 'Укажите целевую схему.',
    sameTable: 'Источник и цель — одна и та же схема: таблицу нельзя скопировать саму в себя.',
  },
  plan: 'Что произойдёт',
  table: 'Таблица',
  inTarget: 'В цели',
  created: 'будет создана',
  exists: 'уже существует',
  columnsHead: 'Столбцы',
  columnsCopied: (copied, of) => `${copied} из ${of}`,
  leftOut: (names) => `Нет в цели, пропущены: ${names}`,
  losses: 'Что может быть потеряно',
  noLosses: 'Из-за типов ничего не теряется.',
  lossLine: (table, column, from, to) => `${table}.${column} (${from} → ${to})`,
  cycle: (names) =>
    `Эти таблицы ссылаются друг на друга по кругу и копируются в указанном порядке: ${names}. При наличии внешних ключей в цели часть строк может быть отклонена.`,
  statements: (n) => `${n} ${ru(n, 'инструкция', 'инструкции', 'инструкций')} в цели`,
  run: 'Копировать',
  running: 'Копирование…',
  progress: (table, index, of, rows) =>
    `Таблица ${index} из ${of}: ${table} – прочитано строк: ${rows}`,
  stop: 'Остановить',
  errorFileTitle: 'Файл для пропущенных строк',
  report: 'Результат',
  outcomes: {
    done: 'скопирована',
    skipped: 'не начата',
    failed: 'ошибка',
    stopped: 'остановлена',
    withGaps: 'скопирована, часть строк пропущена',
  },
  rows: 'Строки',
  rowsOf: (written, read) => `${written} из ${read}`,
  time: 'Время',
  rolledBack: 'ничего из этого не сохранилось',
  partly: 'записанное ранее сохраняется',
  createdStays: 'таблица создана и остаётся в цели',
  clearedStays: 'таблица была очищена ранее: её прежние строки удалены',
  errorFile: 'см. файл ошибок',
  afterErrors: 'Индексы и ключи, которые не удалось создать:',
  allDone: (rows) => `Готово: скопировано строк: ${rows}.`,
  notAllDone: 'Скопировано не всё: см. таблицу.',
  cancel: 'Отмена',
  close: 'Закрыть',
};
