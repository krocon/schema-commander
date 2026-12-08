import type { Translation } from '../../core/i18n/i18n';
import type { EDITOR_EN } from './editor-texts';

export const EDITOR_PL: Translation<typeof EDITOR_EN> = {
  running: (n, of) =>
    of > 1 ? `Wykonywanie: instrukcja ${n} z ${of}` : 'Ta instrukcja jest wykonywana',
  label: 'Edytor SQL',
  loadFailed: 'Nie udało się załadować edytora.',
  loading: 'Ładowanie edytora…',
};
