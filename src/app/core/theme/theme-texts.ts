import { translatable } from '../i18n/i18n';
import { THEME_DE } from './theme-texts.de';
import { THEME_ES } from './theme-texts.es';
import { THEME_FR } from './theme-texts.fr';
import { THEME_PL } from './theme-texts.pl';
import { THEME_RU } from './theme-texts.ru';

/** Names of the two base schemes; every other built-in scheme carries the name of its original. */
export const THEME_EN = {
  dark: 'Dark',
  light: 'Light',
};

export const THEME_TEXTS = translatable('theme', THEME_EN, {
  de: THEME_DE,
  fr: THEME_FR,
  es: THEME_ES,
  pl: THEME_PL,
  ru: THEME_RU,
});
