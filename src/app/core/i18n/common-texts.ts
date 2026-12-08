import { translatable } from './i18n';
import { COMMON_DE } from './common-texts.de';
import { COMMON_ES } from './common-texts.es';
import { COMMON_FR } from './common-texts.fr';
import { COMMON_PL } from './common-texts.pl';
import { COMMON_RU } from './common-texts.ru';

/** Words many dialogs share. A text that belongs to one feature goes into the catalog of that feature. */
export const COMMON_EN = {
  ok: 'OK',
  cancel: 'Cancel',
  close: 'Close',
  save: 'Save',
  delete: 'Delete',
  remove: 'Remove',
  yes: 'Yes',
  no: 'No',
  back: 'Back',
  next: 'Next',
  search: 'Search',
  reset: 'Reset',
  loading: 'Loading …',
  none: 'None',
  all: 'All',
  name: 'Name',
  closeMenu: 'Close menu',
  closeMessage: 'Close message',
  keymapUnreadable: 'Your own shortcuts could not be read; the defaults apply.',
};

export const COMMON_TEXTS = translatable('common', COMMON_EN, {
  de: COMMON_DE,
  fr: COMMON_FR,
  es: COMMON_ES,
  pl: COMMON_PL,
  ru: COMMON_RU,
});
