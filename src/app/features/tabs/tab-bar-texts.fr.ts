import type { Translation } from '../../core/i18n/i18n';
import type { TAB_BAR_EN } from './tab-bar-texts';

export const TAB_BAR_FR: Translation<typeof TAB_BAR_EN> = {
  queries: 'Requêtes',
  queriesOfGroup: (n) => `Requêtes, groupe ${n}`,
  tabName: 'Nom de l’onglet',
  openTransaction: 'Transaction ouverte',
  changedSinceSave: 'Modifié depuis l’enregistrement',
  changed: 'modifié',
  closeTab: (title) => `Fermer ${title}`,
  newTab: 'Nouvel onglet',
  menu: 'Onglet',
};
