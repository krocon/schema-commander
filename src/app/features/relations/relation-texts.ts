import { translatable } from '../../core/i18n/i18n';
import { RELATION_DE } from './relation-texts.de';
import { RELATION_ES } from './relation-texts.es';
import { RELATION_FR } from './relation-texts.fr';
import { RELATION_PL } from './relation-texts.pl';
import { RELATION_RU } from './relation-texts.ru';

/** Texts of following foreign keys (prompt 030). English is the source. */
export const RELATION_EN = {
  onlyTables: 'Relations can be followed in a table opened from the schema tree ("Open data").',
  noCatalog: 'The foreign keys of the table could not be read.',
  noRow: 'Choose a cell first.',
  noKeys: (table: string) => `${table} has no foreign key.`,
  noIncoming: (table: string) => `No table points to ${table}.`,
  nullKey: 'The key is NULL here: it points to nothing.',
  longKey: 'The key is a very long text: it cannot be followed from here.',
  cut: (n: number) => `Too many rows marked: only the first ${n} different keys are followed.`,
  path: 'Path',
  back: 'Back',
  forward: 'Forward',
  keyFilter: (columns: string, n: number) => `${columns}: ${n} keys`,
  dropKeys: 'Show the whole table',
  forwardTitle: (table: string) => `${table} points to`,
  backwardTitle: (table: string) => `${table} is referenced by`,
  listLabel: 'Relations',
  own: 'own',
  nothingThere: 'NULL',
  count: 'Count',
  countAll: 'Count all',
  counting: '…',
  countFailed: '?',
  rows: (n: string) => (n === '1' ? '1 row' : `${n} rows`),
  openHere: 'Open',
  openTab: 'Open in a new tab',
  close: 'Close',
  peekTitle: (table: string) => `${table}`,
  peekNone: 'No row has this key.',
  peekMore: (n: number) => `The first ${n} rows are shown.`,
  rowN: (n: number) => `Row ${n}`,
  nullValue: 'NULL',
  column: 'Column',
  value: 'Value',
  defineTitle: (table: string) => `Relations of ${table}`,
  defineIntro:
    'Where the database defines no foreign key, say here where a column points to. Kept for this connection.',
  fromColumn: 'Column',
  toSchema: 'Schema',
  toTable: 'Table',
  toColumn: 'Column there',
  offers: 'Guessed from the name',
  add: 'Add',
  missing: 'Table and column are needed.',
  yours: 'Your relations of this table',
  noneYet: 'None yet.',
  remove: (text: string) => `Remove ${text}`,
};

export const RELATION_TEXTS = translatable('relations', RELATION_EN, {
  de: RELATION_DE,
  fr: RELATION_FR,
  es: RELATION_ES,
  pl: RELATION_PL,
  ru: RELATION_RU,
});
