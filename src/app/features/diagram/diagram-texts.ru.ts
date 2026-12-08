import type { Translation } from '../../core/i18n/i18n';
import type { DIAGRAM_EN } from './diagram-texts';

const ru = (count: number, one: string, few: string, many: string): string => {
  const a = Math.abs(count);
  const m10 = a % 10;
  const m100 = a % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
};

const n = (count: number, one: string, few: string, many: string) =>
  `${count.toLocaleString('ru')} ${ru(count, one, few, many)}`;

export const DIAGRAM_RU: Translation<typeof DIAGRAM_EN> = {
  title: (schema) => `Диаграмма схемы ${schema}`,
  titleTable: (table) => `Диаграмма вокруг ${table}`,
  loading: 'Чтение схемы…',
  failed: (why) => `Не удалось прочитать схему: ${why}`,
  empty: 'В этой схеме нет таблиц.',
  search: 'Найти таблицу',
  detail: 'Показать',
  detailNames: 'только имена',
  detailKeys: 'ключи',
  detailAll: 'все столбцы',
  depth: 'Соседи на глубину',
  depthN: (depth) => `через ${depth} ${ru(depth, 'ключ', 'ключа', 'ключей')}`,
  zoomIn: 'Увеличить',
  zoomOut: 'Уменьшить',
  fit: 'Показать всё',
  arrange: 'Упорядочить заново',
  tables: 'Таблицы',
  relations: 'Связи',
  noRelations: 'На этой диаграмме нет связей.',
  openData: 'Открыть данные',
  details: 'Сведения',
  remove: 'Убрать с диаграммы',
  add: 'Добавить таблицу',
  addChoose: '– выбрать –',
  addNeighbours: 'Добавить соседние таблицы',
  saveSvg: 'Сохранить как SVG…',
  copyMermaid: 'Копировать как Mermaid',
  copyDbml: 'Копировать как DBML',
  copied: 'Скопировано.',
  saved: (file) => `Сохранено как ${file}.`,
  saveFailed: 'Не удалось записать файл.',
  close: 'Закрыть',
  drawing: (tables, relations) =>
    `${n(tables, 'таблица', 'таблицы', 'таблиц')}, ${n(relations, 'связь', 'связи', 'связей')}`,
  drawingLabel: (tables, relations) =>
    `Диаграмма: ${n(tables, 'таблица', 'таблицы', 'таблиц')} и ${n(relations, 'связь', 'связи', 'связей')}; в списке рядом то же самое`,
  limited: (shown, all) =>
    `В схеме ${n(all, 'таблица', 'таблицы', 'таблиц')}; показаны ${shown} с наибольшим числом связей. Остальные можно добавить из списка.`,
  cut: 'В схеме больше таблиц, чем может загрузить диаграмма.',
  outside: (count) =>
    `${count} ${ru(
      count,
      'связь выходит за пределы этой схемы и не отображается',
      'связи выходят за пределы этой схемы и не отображаются',
      'связей выходит за пределы этой схемы и не отображается',
    )}.`,
  pointsTo: (columns, table, refColumns) => `${columns} → ${table} (${refColumns})`,
  pointedFrom: (table, columns, refColumns) => `${table} (${columns}) → ${refColumns}`,
  one: 'ровно одна',
  zeroOrOne: 'не более одной',
  many: 'много',
  virtual: 'задана здесь, а не в базе данных',
};
