import type { Translation } from '../../core/i18n/i18n';
import type { SHORTCUT_DIALOG_EN } from './shortcut-dialog-texts';

export const SHORTCUT_DIALOG_FR: Translation<typeof SHORTCUT_DIALOG_EN> = {
  title: 'Raccourcis clavier',
  searchActions: 'Rechercher des actions',
  searchPlaceholder: 'Rechercher : nom, identifiant ou raccourci',
  resetAll: 'Tout réinitialiser',
  edit: 'Modifier',
  confirmResetAll: (n) =>
    n <= 1
      ? `Abandonner ${n} raccourci personnalisé et rétablir la valeur par défaut ?`
      : `Abandonner ${n} raccourcis personnalisés et rétablir les valeurs par défaut ?`,
  takenBy: (shortcut, action) => `${shortcut} est déjà attribué à « ${action} ».`,
  replace: 'Remplacer',
  reserved: (shortcut, reason) => `${shortcut} est réservé : ${reason}.`,
  pressKeys: 'Appuyez sur les touches… (Échap pour annuler)',
  removeKey: (key) => `Supprimer ${key}`,
  record: 'Enregistrer',
  rebind: (action) => `Réattribuer : ${action}`,
  another: 'Autre raccourci',
  anotherFor: (action) => `Autre raccourci : ${action}`,
  resetFor: (action) => `Réinitialiser : ${action}`,
  noAction: 'Aucune action ne correspond.',
  note:
    'Estompé : sans effet ici pour l’instant. Pendant l’enregistrement, les raccourcis de la barre ' +
    'de menus sont également désactivés. Les touches dans les fenêtres, les menus et l’éditeur ' +
    '(rechercher, copier…) sont fixes.',
};
