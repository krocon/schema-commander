import type { Translation } from '../../core/i18n/i18n';
import type { COMPARE_EN } from './compare-texts';

const n = (count: number, one: string, few: string, many: string) => {
  const abs = Math.abs(count);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  const form =
    abs === 1 ? one : mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14) ? few : many;
  return `${count.toLocaleString('pl')} ${form}`;
};

export const COMPARE_PL: Translation<typeof COMPARE_EN> = {
  title: 'Porównaj schematy',
  left: 'Lewa',
  right: 'Prawa',
  connection: 'Połączenie',
  schema: 'Schemat',
  chooseConnection: '– wybierz –',
  loadSnapshot: 'Wczytaj migawkę…',
  saveSnapshot: 'Zapisz jako migawkę…',
  snapshotFile: 'Migawka schematu',
  snapshotOf: (schema, tables, views) =>
    `Migawka schematu ${schema}: ${n(tables, 'tabela', 'tabele', 'tabel')}, ${n(views, 'widok', 'widoki', 'widoków')}`,
  notASnapshot: 'Ten plik nie jest migawką schematu.',
  compare: 'Porównaj',
  comparing: 'Odczytywanie obu schematów…',
  failed: (why) => `Porównanie nie powiodło się: ${why}`,
  summary: (onlyLeft, onlyRight, different, same) =>
    `Tylko po lewej: ${onlyLeft} · tylko po prawej: ${onlyRight} · różne: ${different} · takie same: ${same}`,
  noDifferences: 'Brak różnic.',
  onlyDifferences: 'Tylko różnice',
  kind: 'Rodzaj',
  allKinds: 'wszystkie',
  object: 'Obiekt',
  stateHeading: 'Stan',
  find: 'Znajdź obiekt',
  kinds: {
    table: 'Tabela',
    column: 'Kolumna',
    primaryKey: 'Klucz główny',
    index: 'Indeks',
    key: 'Klucz obcy',
    check: 'Ograniczenie CHECK',
    view: 'Widok',
    routine: 'Procedura',
    trigger: 'Wyzwalacz',
  },
  states: {
    same: 'takie samo',
    onlyLeft: 'tylko po lewej',
    onlyRight: 'tylko po prawej',
    different: 'różne',
  },
  pick: (label) => `Uwzględnij ${label} w skrypcie`,
  pickAll: 'wszystkie',
  pickNone: 'żadne',
  items: 'Obiekty',
  definitions: (label) => `Definicje obiektu ${label}`,
  nothingThere: '(brak)',
  scriptRight: 'Skrypt: dopasuj prawą do lewej',
  scriptLeft: 'Skrypt: dopasuj lewą do prawej',
  scriptHint:
    'Skrypt otwiera się w nowej karcie. Nic nie uruchamia się samo; kroki grożące utratą danych są zakomentowane.',
  scriptTitle: (schema) => `Migracja schematu ${schema}`,
  markRename: 'Te dwa obiekty to jeden (zmieniona nazwa)',
  renames: 'Zmiany nazw',
  renameLine: (table, from, to) => (table ? `${table}: ${from} → ${to}` : `${from} → ${to}`),
  removeRename: (from) => `Cofnij zmianę nazwy ${from}`,
  report: 'Zapisz raport…',
  reportTitle: (left, right) => `Porównane schematy: ${left} i ${right}`,
  saved: (file) => `Zapisano jako ${file}.`,
  saveFailed: 'Nie udało się zapisać pliku.',
  readFailed: 'Nie udało się odczytać pliku.',
  close: 'Zamknij',
  needBoth: 'Wybierz schemat lub migawkę po obu stronach.',
};
