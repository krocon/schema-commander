import type { Translation } from '../../core/i18n/i18n';
import type { COMPARE_EN } from './compare-texts';

const n = (count: number, one: string, few: string, many: string) => {
  const abs = Math.abs(count);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  const form =
    mod10 === 1 && mod100 !== 11
      ? one
      : mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)
        ? few
        : many;
  return `${count.toLocaleString('ru')} ${form}`;
};

export const COMPARE_RU: Translation<typeof COMPARE_EN> = {
  title: 'Сравнение схем',
  left: 'Слева',
  right: 'Справа',
  connection: 'Подключение',
  schema: 'Схема',
  chooseConnection: '– выберите –',
  loadSnapshot: 'Загрузить снимок…',
  saveSnapshot: 'Сохранить как снимок…',
  snapshotFile: 'Снимок схемы',
  snapshotOf: (schema, tables, views) =>
    `Снимок схемы ${schema}: ${n(tables, 'таблица', 'таблицы', 'таблиц')}, ${n(views, 'представление', 'представления', 'представлений')}`,
  notASnapshot: 'Этот файл не является снимком схемы.',
  compare: 'Сравнить',
  comparing: 'Чтение обеих схем…',
  failed: (why) => `Сравнение не удалось: ${why}`,
  summary: (onlyLeft, onlyRight, different, same) =>
    `Только слева: ${onlyLeft} · только справа: ${onlyRight} · различаются: ${different} · совпадают: ${same}`,
  noDifferences: 'Различий нет.',
  onlyDifferences: 'Только различия',
  kind: 'Тип',
  allKinds: 'все',
  object: 'Объект',
  stateHeading: 'Состояние',
  find: 'Найти объект',
  kinds: {
    table: 'Таблица',
    column: 'Столбец',
    primaryKey: 'Первичный ключ',
    index: 'Индекс',
    key: 'Внешний ключ',
    check: 'Ограничение CHECK',
    view: 'Представление',
    routine: 'Подпрограмма',
    trigger: 'Триггер',
  },
  states: {
    same: 'совпадает',
    onlyLeft: 'только слева',
    onlyRight: 'только справа',
    different: 'различается',
  },
  pick: (label) => `Включить ${label} в скрипт`,
  pickAll: 'все',
  pickNone: 'ничего',
  items: 'Объекты',
  definitions: (label) => `Определения для ${label}`,
  nothingThere: '(отсутствует)',
  scriptRight: 'Скрипт: привести правую к левой',
  scriptLeft: 'Скрипт: привести левую к правой',
  scriptHint:
    'Скрипт откроется во вкладке. Ничего не выполняется автоматически; шаги с риском потери данных закомментированы.',
  scriptTitle: (schema) => `Миграция схемы ${schema}`,
  markRename: 'Эти два объекта — один (переименован)',
  renames: 'Переименования',
  renameLine: (table, from, to) => (table ? `${table}: ${from} → ${to}` : `${from} → ${to}`),
  removeRename: (from) => `Отменить переименование ${from}`,
  report: 'Сохранить отчёт…',
  reportTitle: (left, right) => `Сравнение схем: ${left} и ${right}`,
  saved: (file) => `Сохранено как ${file}.`,
  saveFailed: 'Не удалось записать файл.',
  readFailed: 'Не удалось прочитать файл.',
  close: 'Закрыть',
  needBoth: 'Выберите схему или снимок с обеих сторон.',
};
