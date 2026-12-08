import type { Translation } from '../../core/i18n/i18n';
import type { TAB_BAR_EN } from './tab-bar-texts';

export const TAB_BAR_PL: Translation<typeof TAB_BAR_EN> = {
  queries: 'Zapytania',
  queriesOfGroup: (n) => `Zapytania, grupa ${n}`,
  tabName: 'Nazwa karty',
  openTransaction: 'Otwarta transakcja',
  changedSinceSave: 'Zmieniono od ostatniego zapisu',
  changed: 'zmieniono',
  closeTab: (title) => `Zamknij ${title}`,
  newTab: 'Nowa karta',
  menu: 'Karta',
};
