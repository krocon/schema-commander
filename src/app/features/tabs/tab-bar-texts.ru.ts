import type { Translation } from '../../core/i18n/i18n';
import type { TAB_BAR_EN } from './tab-bar-texts';

export const TAB_BAR_RU: Translation<typeof TAB_BAR_EN> = {
  queries: 'Запросы',
  queriesOfGroup: (n) => `Запросы, группа ${n}`,
  tabName: 'Название вкладки',
  openTransaction: 'Открытая транзакция',
  changedSinceSave: 'Изменено после сохранения',
  changed: 'изменено',
  closeTab: (title) => `Закрыть ${title}`,
  newTab: 'Новая вкладка',
  menu: 'Вкладка',
};
