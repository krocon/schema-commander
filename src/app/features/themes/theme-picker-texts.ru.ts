import type { Translation } from '../../core/i18n/i18n';
import type { THEME_PICKER_EN } from './theme-picker-texts';

function ru(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  const m10 = a % 10;
  const m100 = a % 100;
  if (m10 === 1 && m100 !== 11) return one;
  return m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? few : many;
}

export const THEME_PICKER_RU: Translation<typeof THEME_PICKER_EN> = {
  title: 'Цветовая схема',
  filter: 'Фильтр',
  filterPlaceholder: 'Название, «светлая» или «тёмная»',
  count: (shown, total) => `${shown} из ${total} ${ru(total, 'схемы', 'схем', 'схем')}`,
  schemes: 'Цветовые схемы',
  followSystem: 'Как в системе',
  own: 'Собственные',
  dark: 'Тёмная',
  light: 'Светлая',
  darkKind: 'тёмная',
  lightKind: 'светлая',
  none: 'Ни одна схема не подходит под фильтр.',
  ownNotice: (notice) => `Собственные схемы: ${notice}`,
  newFromChosen: 'Создать на основе выбранной…',
  newFromChosenHint: 'Создаёт копию выбранной схемы и открывает её для редактирования',
  edit: 'Редактировать…',
  editHint: 'Редактировать можно только собственные схемы',
  import: 'Импорт…',
  hint: 'Клавиши со стрелками сразу применяют схему, Enter сохраняет её, Esc возвращает прежнюю.',
  importTitle: 'Импорт цветовой схемы',
  fileKind: 'Цветовая схема',
  notAScheme: 'Этот файл не является цветовой схемой.',
};
