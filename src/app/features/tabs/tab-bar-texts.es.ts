import type { Translation } from '../../core/i18n/i18n';
import type { TAB_BAR_EN } from './tab-bar-texts';

export const TAB_BAR_ES: Translation<typeof TAB_BAR_EN> = {
  queries: 'Consultas',
  queriesOfGroup: (n) => `Consultas, grupo ${n}`,
  tabName: 'Nombre de la pestaña',
  openTransaction: 'Transacción abierta',
  changedSinceSave: 'Modificada desde que se guardó',
  changed: 'modificada',
  closeTab: (title) => `Cerrar ${title}`,
  newTab: 'Nueva pestaña',
  menu: 'Pestaña',
};
