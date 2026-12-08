import type { Translation } from '../../core/i18n/i18n';
import type { ROW_FORM_EN } from './row-form-texts';

const ru = (n: number, one: string, few: string, many: string) => {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
};

export const ROW_FORM_RU: Translation<typeof ROW_FORM_EN> = {
  title: 'Строка как форма',
  width: 'Ширина формы строки',
  noRow: 'Установите курсор на строку результата.',
  rowOf: (row, rows) => `Строка ${row.toLocaleString('ru')} из ${rows.toLocaleString('ru')}`,
  comparing: (count) => `${count} ${ru(count, 'строка', 'строки', 'строк')} рядом`,
  first: 'Первая строка',
  previous: 'Предыдущая строка',
  next: 'Следующая строка',
  last: 'Последняя строка',
  goTo: 'Перейти к строке',
  filter: 'Найти столбец',
  nonNull: 'Только со значением',
  changed: 'Только изменённые',
  compare: 'Отмеченные строки рядом',
  column: 'Столбец',
  type: 'Тип',
  value: 'Значение',
  rowN: (row) => `Строка ${row.toLocaleString('ru')}`,
  more: 'ещё',
  moreOf: (name) => `Показать ${name} целиком в панели значений`,
  edit: 'Изменить',
  editOf: (name) => `Изменить ${name}`,
  copyField: 'Копировать',
  copyFieldOf: (name) => `Копировать значение ${name}`,
  copyList: 'Копировать как «имя: значение»',
  copyJson: 'Копировать как JSON',
  copied: 'Скопировано.',
  shown: (shown, all) => `${shown} из ${all} ${ru(all, 'столбца', 'столбцов', 'столбцов')}`,
  failed: (why) => `Не удалось прочитать строку: ${why}`,
};
