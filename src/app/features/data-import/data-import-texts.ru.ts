import type { Translation } from '../../core/i18n/i18n';
import type { DATA_IMPORT_EN } from './data-import-texts';

const ru = (n: number, one: string, few: string, many: string): string => {
  const a = Math.abs(n);
  const m10 = a % 10;
  const m100 = a % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
};

export const DATA_IMPORT_RU: Translation<typeof DATA_IMPORT_EN> = {
  title: 'Импорт данных',
  file: 'Файл',
  chooseFile: 'Выбрать файл…',
  noFile: 'Файл не выбран',
  fileTypes: 'CSV, TSV, JSON, NDJSON',
  format: 'Формат',
  delimiter: 'Разделитель',
  encoding: 'Кодировка',
  header: 'Строка заголовка',
  skipLines: 'Пропустить строки',
  nullTexts: 'Тексты для NULL',
  emptyIsNull: 'Пустое поле считается NULL',
  detect: 'определить',
  yes: 'да',
  no: 'нет',
  comma: 'Запятая',
  semicolon: 'Точка с запятой',
  tab: 'Табуляция',
  pipe: 'Вертикальная черта',
  formats: {
    auto: 'определить',
    csv: 'CSV / TSV',
    json: 'JSON (массив объектов)',
    ndjson: 'NDJSON (по одному объекту в строке)',
  },
  delimiterIs: (d) => `разделитель ${d}`,
  withHeader: 'со строкой заголовка',
  withoutHeader: 'без строки заголовка',
  preview: 'Начало файла',
  previewBroken: (n) =>
    `Не удалось прочитать ${n} ${ru(n, 'запись', 'записи', 'записей')} в начале файла.`,
  previewFailed: (why) => `Не удалось прочитать файл: ${why}`,
  empty: 'Файл не содержит записей.',
  target: 'Цель',
  schema: 'Схема',
  existingTable: 'Существующая таблица',
  newTable: 'Новая таблица',
  table: 'Таблица',
  chooseTable: '– выбрать –',
  tableName: 'Имя',
  ddl: 'Инструкция создания таблицы (можно изменить)',
  propose: 'Предложить заново',
  createTable: 'Создать таблицу',
  created: (name) => `Таблица ${name} создана.`,
  createFailed: (why) => `Таблица не создана: ${why}`,
  mapping: 'Столбцы',
  targetColumn: 'Столбец таблицы',
  type: 'Тип',
  source: 'Значение из',
  skipColumn: '– ничего (по умолчанию) –',
  fixedValue: 'фиксированное значение',
  fixedLabel: (column) => `Фиксированное значение для ${column}`,
  sourceLabel: (column) => `Значение для ${column}`,
  unfilled: (names) => `Без значения и без значения по умолчанию: ${names}`,
  conversion: 'Преобразование',
  trim: 'Удалять пробелы по краям значений',
  decimalComma: 'Числа с десятичной запятой (1.234,56)',
  dates: 'Даты',
  datesIso: 'сначала год (2026-11-30)',
  datesDmy: 'сначала день (30.11.2026)',
  datesMdy: 'сначала месяц (11/30/2026)',
  mode: 'Запись',
  clearFirst: 'Сначала удалить все строки таблицы',
  onError: 'При ошибке в строке',
  abort: 'остановить импорт',
  skip: 'пропустить строку и записать в журнал',
  wholeTransaction: 'Всё в одной транзакции (все строки или ни одной)',
  errorFile: 'Файл ошибок',
  chooseErrorFile: 'Выбрать…',
  noErrorFile: 'нет — отображаются только первые проблемы',
  start: 'Импортировать',
  running: (n) =>
    `${n.toLocaleString('ru')} ${ru(n, 'запись прочитана', 'записи прочитаны', 'записей прочитано')}…`,
  stop: 'Остановить',
  close: 'Закрыть',
  again: 'Новый импорт',
  done: (n) =>
    `${n.toLocaleString('ru')} ${ru(n, 'строка импортирована', 'строки импортированы', 'строк импортировано')}.`,
  doneSkipped: (n, skipped) =>
    `${n.toLocaleString('ru')} ${ru(n, 'строка импортирована', 'строки импортированы', 'строк импортировано')}, ${skipped.toLocaleString('ru')} ${ru(skipped, 'строка пропущена', 'строки пропущены', 'строк пропущено')}.`,
  cancelledNothing: 'Остановлено. Ничего не импортировано: таблица осталась без изменений.',
  cancelledSome: (n) =>
    `Остановлено. ${n.toLocaleString('ru')} уже ${ru(
      n,
      'импортированная строка остаётся',
      'импортированные строки остаются',
      'импортированных строк остаётся',
    )} в таблице.`,
  failedNothing: 'Сбой. Ничего не импортировано: таблица осталась без изменений.',
  failedSome: (n) =>
    `Сбой. ${n.toLocaleString('ru')} ранее ${ru(
      n,
      'импортированная строка остаётся',
      'импортированные строки остаются',
      'импортированных строк остаётся',
    )} в таблице.`,
  failed: (why) => `Сбой импорта: ${why}`,
  counts: (read, written, skipped) =>
    `Прочитано ${read.toLocaleString('ru')} · записано ${written.toLocaleString('ru')} · пропущено ${skipped.toLocaleString('ru')}`,
  emptied: 'Таблица была предварительно очищена: прежние строки удалены.',
  problems: 'Первые проблемы',
  line: (n) => (n > 0 ? `Строка ${n.toLocaleString('ru')}` : 'Файл'),
  showErrorFile: 'Показать файл ошибок',
  dialogFailed: 'Не удалось открыть диалог выбора файла.',
  notConnected: 'Сначала откройте подключение.',
};
