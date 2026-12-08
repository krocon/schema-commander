import type { Translation } from '../../core/i18n/i18n';
import type { GUARD_EN } from './guard-texts';

export const GUARD_FR: Translation<typeof GUARD_EN> = {
  classes: {
    read: 'lit',
    write: 'modifie des données',
    ddl: 'modifie le schéma',
    dangerous: 'détruit des données ou attribue des droits',
  },
  protections: {
    free: 'libre',
    ask: 'demander',
    readonly: 'lecture seule',
  },
  titleDangerous: (n) =>
    n === 1
      ? 'Cette instruction détruit des données ou modifie des droits'
      : `${n} instructions détruisent des données ou modifient des droits`,
  titleChanging: (n) =>
    n === 1
      ? 'Cette instruction modifie la base de données'
      : `${n} instructions modifient la base de données`,
  badgeReadonly: 'lecture seule',
  badgeProtected: 'protégée',
  others: (total) =>
    `L'exécution comprend ${total} ${total === 0 || total === 1 ? 'instruction' : 'instructions'} ; les autres s'exécutent sans confirmation.`,
  typeName: 'Pour confirmer, saisissez le nom de la connexion :',
  run: 'Exécuter',
};
