import { translatable } from '../core/i18n/i18n';
import { SHARED_DE } from './shared-texts.de';
import { SHARED_ES } from './shared-texts.es';
import { SHARED_FR } from './shared-texts.fr';
import { SHARED_PL } from './shared-texts.pl';
import { SHARED_RU } from './shared-texts.ru';

/** Texts of the shared widgets (splitter, context menu). */
export const SHARED_EN = {
  resize: 'Resize',
  contextMenu: 'Context menu',
};

export const SHARED_TEXTS = translatable('shared', SHARED_EN, {
  de: SHARED_DE,
  fr: SHARED_FR,
  es: SHARED_ES,
  pl: SHARED_PL,
  ru: SHARED_RU,
});
