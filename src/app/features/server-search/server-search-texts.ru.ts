import type { Translation } from '../../core/i18n/i18n';
import type { SERVER_SEARCH_EN } from './server-search-texts';

const ru = (count: number, one: string, few: string, many: string) => {
  const abs = Math.abs(count);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
};

const n = (count: number, one: string, few: string, many: string) =>
  `${count.toLocaleString('ru')} ${ru(count, one, few, many)}`;

const digits = (s: string) => {
  const d = String(s).replace(/\D/g, '');
  return d ? Number(d) : 0;
};

export const SERVER_SEARCH_RU: Translation<typeof SERVER_SEARCH_EN> = {
  title: 'Поиск на сервере',
  titleTable: (table) => `Поиск в ${table}`,
  text: 'Текст',
  mode: 'Совпадение',
  contains: 'содержит',
  exact: 'точное совпадение',
  regex: 'регулярное выражение',
  caseSensitive: 'Учитывать регистр',
  where: 'Искать в',
  data: 'Строки таблиц',
  sources:
    'Определения (представления, подпрограммы, триггеры, ограничения CHECK, значения по умолчанию, комментарии)',
  names: 'Имена объектов',
  columns: 'Столбцы',
  columnsText: 'тексты',
  columnsNumbers: 'тексты и числа',
  columnsAll: 'всё, кроме двоичных данных',
  schemas: 'Схемы',
  allSchemas: 'ничего не выбрано: все',
  maxHits: 'Совпадений на таблицу',
  timeout: 'Секунд на таблицу (0: без ограничения)',
  skipOver: 'Пропускать таблицы с числом строк больше (0: не пропускать)',
  readOnly: 'Поиск работает только на чтение — таблица за таблицей.',
  guarded: 'Это подключение защищено: поиск читает все доступные таблицы.',
  start: 'Искать',
  stop: 'Остановить',
  close: 'Закрыть',
  copy: 'Копировать результаты',
  copied: 'Результаты скопированы.',
  preparing: 'Чтение таблиц…',
  progress: (done, total, table) =>
    `Таблица ${done.toLocaleString('ru')} из ${total.toLocaleString('ru')}: ${table}`,
  found: (rows, sources) =>
    `Найдено: ${n(rows, 'строка', 'строки', 'строк')}, ${n(sources, 'определение', 'определения', 'определений')}.`,
  stopped: 'Остановлено.',
  lost: 'Подключение было потеряно.',
  moreSources: 'Текст содержится в большем числе определений, чем показано.',
  leftOut: (count) =>
    `${ru(count, `Пропущена ${count.toLocaleString('ru')} таблица`, `Пропущены ${count.toLocaleString('ru')} таблицы`, `Пропущено ${count.toLocaleString('ru')} таблиц`)}.`,
  failed: (why) => `Поиск не удался: ${why}`,
  rowsHeading: 'Строки',
  sourcesHeading: 'Определения',
  skippedHeading: 'Пропущены',
  more: 'ещё строки',
  openRows: 'Показать строки',
  openRowsOf: (table, column) => `Показать строки таблицы ${table}, где ${column} содержит текст`,
  openDefinition: 'Показать определение',
  openDefinitionOf: (name) => `Показать определение ${name}`,
  line: (line) => `строка ${line}`,
  anyColumn: '(столбец неизвестен)',
  kinds: {
    view: 'Представление',
    matview: 'Материализованное представление',
    routine: 'Подпрограмма',
    trigger: 'Триггер',
    check: 'Ограничение CHECK',
    default: 'Значение по умолчанию',
    comment: 'Комментарий',
    table: 'Таблица',
    name: 'Имя',
  },
  skipLarge: (rows) => `около ${rows} ${ru(digits(rows), 'строки', 'строк', 'строк')}`,
  skipNoColumns: 'нет столбцов подходящего типа',
  skipTimeout: 'слишком долго',
  nothing: 'Ничего не найдено.',
  notConnected: 'Сначала откройте подключение.',
};
