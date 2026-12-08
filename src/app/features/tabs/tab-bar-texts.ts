import { translatable } from '../../core/i18n/i18n';
import { TAB_BAR_DE } from './tab-bar-texts.de';
import { TAB_BAR_ES } from './tab-bar-texts.es';
import { TAB_BAR_FR } from './tab-bar-texts.fr';
import { TAB_BAR_PL } from './tab-bar-texts.pl';
import { TAB_BAR_RU } from './tab-bar-texts.ru';

/** Texts of the tab strip (prompts 004, 016). English is the source. */
export const TAB_BAR_EN = {
  queries: 'Queries',
  queriesOfGroup: (n: number) => `Queries, group ${n}`,
  tabName: 'Name of the tab',
  openTransaction: 'Open transaction',
  changedSinceSave: 'Changed since it was saved',
  changed: 'changed',
  closeTab: (title: string) => `Close ${title}`,
  newTab: 'New tab',
  menu: 'Tab',
};

export const TAB_BAR_TEXTS = translatable('tabBar', TAB_BAR_EN, {
  de: TAB_BAR_DE,
  fr: TAB_BAR_FR,
  es: TAB_BAR_ES,
  pl: TAB_BAR_PL,
  ru: TAB_BAR_RU,
});
