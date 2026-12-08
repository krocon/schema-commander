import type { Translation } from '../../core/i18n/i18n';
import type { FORMAT_EN } from './format-texts';

export const FORMAT_FR: Translation<typeof FORMAT_EN> = {
  running: 'Formatage…',
  cancel: 'Annuler',
  unchanged: 'Rien à modifier : le texte est déjà mis en forme ainsi.',
  nothing: "Il n'y a rien à formater ici.",
  stale: 'Le texte a été modifié pendant le formatage ; il a été laissé tel quel.',
  busy: 'Le formatage est encore en cours.',
  cancelled: 'Le formatage a été arrêté ; le texte est inchangé.',
};
