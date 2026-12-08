import type { Translation } from '../../core/i18n/i18n';
import type { STATS_EN } from './stats-texts';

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

export const STATS_RU: Translation<typeof STATS_EN> = {
  labels: {
    cells: 'Количество',
    nonNull: 'Не NULL',
    distinct: 'Уникальные',
    sum: 'Сумма',
    mean: 'Среднее',
    min: 'Мин.',
    max: 'Макс.',
    first: 'Первое',
    last: 'Последнее',
    span: 'Интервал',
    shortest: 'Самое короткое',
    longest: 'Самое длинное',
  },
  working: '…',
  region: 'Показатели выделения',
  copyHint: (label) => `Копировать: ${label}`,
  copied: (label) => `${label}: скопировано.`,
  ignored: (n) =>
    ru(
      n,
      `${n} ячейка не является числом`,
      `${n} ячейки не являются числами`,
      `${n} ячеек не являются числами`,
    ),
  moreThan: (n) => `более ${n}`,
  days: (n) => `${n} ${ru(digits(n), 'день', 'дня', 'дней')}`,
  chars: (n) => `${n} ${ru(digits(n), 'символ', 'символа', 'символов')}`,
  noSum: 'У выделения нет суммы: в нём нет чисел.',
  noCell: 'Сначала выберите ячейку: сводка строится по её столбцу.',
  summaryTitle: (column) => `Столбец ${column}`,
  summaryWorking: 'Чтение столбца…',
  summaryFailed: (why) => `Не удалось построить сводку по столбцу: ${why}`,
  figure: 'Показатель',
  value: 'Значение',
  inStatus: 'Строка состояния',
  inStatusHint: (label) => `Показывать «${label}» в строке состояния`,
  copy: 'Копировать',
  top: 'Самые частые значения',
  topPartial: 'В столбце слишком много различных значений: в списке могут быть не все.',
  times: 'Количество',
  share: 'Доля',
  nullValue: 'NULL',
  emptyText: '(пусто)',
  close: 'Закрыть',
};
