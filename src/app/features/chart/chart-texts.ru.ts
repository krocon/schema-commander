import type { Translation } from '../../core/i18n/i18n';
import type { CHART_EN } from './chart-texts';

const ru = (n: number, one: string, few: string, many: string): string => {
  const a = Math.abs(n);
  const m10 = a % 10;
  const m100 = a % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
};

export const CHART_RU: Translation<typeof CHART_EN> = {
  chart: 'График',
  table: 'Таблица',
  showChart: 'Показать результат в виде графика',
  showTable: 'Показать результат в виде таблицы',
  settings: 'Настройки графика',
  kind: 'Тип',
  kinds: { line: 'Линейный', bar: 'Столбчатый', scatter: 'Точечный' },
  x: 'X',
  rowNumber: '(номер строки)',
  values: 'Значения',
  valuesChosen: (n) => `${n} ${ru(n, 'столбец', 'столбца', 'столбцов')}`,
  group: 'Группировать по',
  none: '(нет)',
  agg: 'Несколько значений',
  aggs: { sum: 'Сумма', avg: 'Среднее', count: 'Количество', min: 'Минимум', max: 'Максимум' },
  sort: 'Порядок',
  sorts: {
    none: 'Как в результате',
    label: 'По имени',
    valueDesc: 'Сначала наибольшие',
    valueAsc: 'Сначала наименьшие',
  },
  log: 'Логарифмическая шкала',
  stacked: 'С накоплением',
  zoomIn: 'Увеличить',
  zoomOut: 'Уменьшить',
  left: 'Сдвинуть влево',
  right: 'Сдвинуть вправо',
  reset: 'Показать всё',
  zoomHint: 'Выделите область на графике для масштабирования; двойной клик возвращает полный вид.',
  saveSvg: 'Сохранить как SVG…',
  copySvg: 'Копировать как SVG',
  saved: (file) => `Сохранено: ${file}`,
  copied: 'Скопировано.',
  saveFailed: 'Не удалось выполнить операцию.',
  legend: 'Серии',
  hide: (name) => `Скрыть ${name}`,
  show: (name) => `Показать ${name}`,
  working: 'Чтение результата…',
  waiting: 'График появится после завершения инструкции.',
  nothing: 'Нечего отобразить: для графика нужен числовой столбец.',
  chooseValues: 'Выберите хотя бы один столбец значений.',
  tooMany:
    'Слишком много точек для графика: выполните агрегацию в запросе или выберите меньше столбцов.',
  noPoints: 'Нет точек: выбранные столбцы не содержат чисел.',
  thinned: (shown, of) => `Отображено ${shown} из ${of} точек (пики сохранены)`,
  nulls: (n) => `Значения NULL (${n}) отображаются как разрывы`,
  skipped: (n) => `Пропущено значений: ${n} (не число или отсутствует X)`,
  cutGroups: (n, max) =>
    `Пропущено ещё групп: ${n} (не более ${max} ${ru(max, 'серии', 'серий', 'серий')})`,
  cutCategories: (n) => `Пропущено ещё категорий: ${n}`,
  described: (kind, series, points) => `График (${kind}) для ${series}; точек: ${points}.`,
  range: (name, min, max) => `${name}: от ${min} до ${max}.`,
  tableHint: 'Значения находятся в таблице результатов.',
  fileName: 'график',
};
