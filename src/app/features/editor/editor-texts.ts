import { translatable } from '../../core/i18n/i18n';
import { EDITOR_DE } from './editor-texts.de';
import { EDITOR_ES } from './editor-texts.es';
import { EDITOR_FR } from './editor-texts.fr';
import { EDITOR_PL } from './editor-texts.pl';
import { EDITOR_RU } from './editor-texts.ru';

/** Texts of the SQL editor. English is the source. */
export const EDITOR_EN = {
  running: (n: number, of: number) =>
    of > 1 ? `Running: statement ${n} of ${of}` : 'This statement is running',
  label: 'SQL editor',
  loadFailed: 'The editor could not be loaded.',
  loading: 'Loading the editor …',
};

export const EDITOR_TEXTS = translatable('editor', EDITOR_EN, {
  de: EDITOR_DE,
  fr: EDITOR_FR,
  es: EDITOR_ES,
  pl: EDITOR_PL,
  ru: EDITOR_RU,
});
