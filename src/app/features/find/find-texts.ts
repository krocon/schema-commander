import { translatable } from '../../core/i18n/i18n';
import { FIND_DE } from './find-texts.de';
import { FIND_ES } from './find-texts.es';
import { FIND_FR } from './find-texts.fr';
import { FIND_PL } from './find-texts.pl';
import { FIND_RU } from './find-texts.ru';

/** Texts of searching in a result and of the column list (prompt 029). English is the source. */
export const FIND_EN = {
  bar: 'Search in the result',
  field: 'Search',
  placeholder: 'Search in the result',
  caseSensitive: 'Match case',
  wholeWord: 'Whole word',
  regex: 'Regular expression',
  inColumn: 'Search in',
  allColumns: 'All columns',
  previous: 'Previous hit',
  next: 'Next hit',
  close: 'Close the search',
  none: 'No hits',
  hits: (n: string) => (n === '1' ? '1 hit' : `${n} hits`),
  hitOf: (at: string, n: string) => `${at} of ${n}`,
  counting: (n: string) => `${n} hits so far …`,
  manyHits: (kept: string) => `Only the first ${kept} hits are marked and jumped to.`,
  badPattern: (why: string) => `Not a regular expression: ${why}`,
  row: 'Row',
  goToRow: 'Go to row',
  go: 'Go',
  noOther: 'No other value below in this column.',
  noNull: 'No NULL below in this column.',
  noCursor: 'Choose a cell first.',
  noResult: 'There is no result to search in.',
  columns: 'Columns',
  columnsTitle: 'Columns of the result',
  columnFilter: 'Filter columns',
  columnList: 'Columns',
  shown: 'Shown',
  pinned: 'Pinned',
  showColumn: (name: string) => `Show ${name}`,
  pinColumn: (name: string) => `Keep ${name} at the left`,
  moveUp: (name: string) => `Move ${name} forward`,
  moveDown: (name: string) => `Move ${name} back`,
  jump: 'Go to column',
  showAll: 'Show all',
  fit: 'Fit all widths',
  reset: 'Reset',
  done: 'Close',
  hint: 'Enter goes to the column; Alt+↑/↓ moves it.',
  noColumns: 'No column matches.',
  columnCount: (shown: number, all: number) => `${shown} of ${all} shown`,
};

export const FIND_TEXTS = translatable('find', FIND_EN, {
  de: FIND_DE,
  fr: FIND_FR,
  es: FIND_ES,
  pl: FIND_PL,
  ru: FIND_RU,
});
