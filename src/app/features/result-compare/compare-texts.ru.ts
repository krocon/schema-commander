import type { Translation } from '../../core/i18n/i18n';
import type { COMPARE_EN } from './compare-texts';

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

export const COMPARE_RU: Translation<typeof COMPARE_EN> = {
  title: 'Сравнение результатов',
  left: 'Слева',
  right: 'Справа',
  rowsOf: (rows) => `${rows} ${ru(digits(rows), 'строка', 'строки', 'строк')}`,
  match: 'Сопоставлять строки по',
  byKey: 'ключевым столбцам',
  byPosition: 'их позиции',
  keys: 'Ключ',
  ignore: 'Игнорировать',
  column: 'Столбец',
  columns: 'Столбцы',
  tolerances: 'Считать равными',
  trim: 'Текст, отличающийся только пробелами в начале или конце',
  ignoreCase: 'Текст, отличающийся только регистром букв',
  round: 'Числа, равные после округления до',
  decimals: 'знаков после запятой',
  decimalsLabel: 'Знаки после запятой',
  leftColumnsOnly: (names) => `Только в левом результате, не сравниваются: ${names}`,
  rightColumnsOnly: (names) => `Только в правом результате, не сравниваются: ${names}`,
  pairedByPosition:
    'Ни одно имя столбца не совпадает в обоих результатах: столбцы сопоставлены по позиции.',
  problems: {
    same: 'Выберите два разных результата.',
    noColumns: 'У результатов нет общих столбцов.',
    noKey: 'Выберите хотя бы один ключевой столбец или сравните по позиции.',
  },
  tooFew:
    'Для сравнения во вкладке нужно два результата: закрепите один и выполните запрос снова или запустите скрипт.',
  compare: 'Сравнить',
  cancel: 'Отмена',
  close: 'Закрыть',
  stop: 'Остановить',
  progress: (percent) => `Сравнение… ${percent} %`,
  bar: 'Сравнение',
  figures: {
    same: 'совпадают',
    changed: 'изменены',
    leftOnly: 'только слева',
    rightOnly: 'только справа',
    duplicates: 'ключ неуникален',
  },
  identical: 'Результаты одинаковы.',
  onlyDifferences: 'Только различия',
  next: 'Следующее различие',
  previous: 'Предыдущее различие',
  export: 'Экспортировать различия…',
  noMore: 'В этом направлении больше нет различий.',
  legend:
    '≡ совпадает · ← только слева · → только справа · ≠← / ≠→ изменено (значения слева / справа) · ‼ ключ неуникален',
  duplicates: (keys, more) =>
    `Повторяющиеся ключи не были сопоставлены ни с чем: ${keys}${more ? ' …' : ''}`,
  changedColumns: (list) => `Различия по столбцам: ${list}`,
  cut: 'В результате больше строк, чем можно сохранить: счётчики верны, часть строк опущена.',
  sides: (left, right) => `${left} ↔ ${right}`,
};
