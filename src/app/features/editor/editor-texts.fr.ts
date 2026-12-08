import type { Translation } from '../../core/i18n/i18n';
import type { EDITOR_EN } from './editor-texts';

export const EDITOR_FR: Translation<typeof EDITOR_EN> = {
  running: (n, of) =>
    of > 1 ? `En cours : instruction ${n} sur ${of}` : 'Cette instruction est en cours',
  label: 'Éditeur SQL',
  loadFailed: 'Impossible de charger l’éditeur.',
  loading: 'Chargement de l’éditeur…',
};
