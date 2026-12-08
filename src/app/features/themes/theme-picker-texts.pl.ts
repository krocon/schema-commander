import type { Translation } from '../../core/i18n/i18n';
import type { THEME_PICKER_EN } from './theme-picker-texts';

export const THEME_PICKER_PL: Translation<typeof THEME_PICKER_EN> = {
  title: 'Schemat kolorów',
  filter: 'Filtr',
  filterPlaceholder: 'Nazwa, „jasny” lub „ciemny”',
  count: (shown, total) => `${shown} z ${total} ${total === 1 ? 'schematu' : 'schematów'}`,
  schemes: 'Schematy kolorów',
  followSystem: 'Zgodnie z systemem',
  own: 'Własne',
  dark: 'Ciemny',
  light: 'Jasny',
  darkKind: 'ciemny',
  lightKind: 'jasny',
  none: 'Żaden schemat nie pasuje do filtra.',
  ownNotice: (notice) => `Własne schematy: ${notice}`,
  newFromChosen: 'Nowy na podstawie wybranego…',
  newFromChosenHint: 'Tworzy kopię wybranego schematu i otwiera ją do edycji',
  edit: 'Edytuj…',
  editHint: 'Edytować można tylko własne schematy',
  import: 'Importuj…',
  hint: 'Klawisze strzałek od razu pokazują schemat, Enter go zachowuje, Esc przywraca poprzedni.',
  importTitle: 'Importuj schemat kolorów',
  fileKind: 'Schemat kolorów',
  notAScheme: 'Ten plik nie jest schematem kolorów.',
};
