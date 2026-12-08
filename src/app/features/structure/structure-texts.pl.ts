import type { StructureTexts } from './structure-texts';

function pl(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  if (a === 1) return one;
  const m10 = a % 10;
  const m100 = a % 100;
  return m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? few : many;
}

export const STRUCTURE_PL: StructureTexts = {
  editTitle: (table) => `Struktura tabeli ${table}`,
  newTitle: (schema) => (schema ? `Nowa tabela w schemacie ${schema}` : 'Nowa tabela'),
  dropTitle: (table) => `Usuń ${table}`,
  truncateTitle: (table) => `Wyczyść ${table}`,
  duplicateTitle: (table) => `Duplikuj ${table}`,
  loading: 'Odczytywanie tabeli…',
  tableName: 'Nazwa tabeli',
  columns: 'Kolumny',
  name: 'Nazwa',
  type: 'Typ',
  notNull: 'NOT NULL',
  default: 'Domyślna',
  primaryKey: 'Klucz',
  addColumn: 'Dodaj kolumnę',
  moveUp: (name) => `Przesuń ${name} w górę`,
  moveDown: (name) => `Przesuń ${name} w dół`,
  remove: (name) => `Usuń ${name}`,
  unnamed: 'ten wiersz',
  indexes: 'Indeksy',
  indexColumns: 'Kolumny (a, b)',
  unique: 'Unikalny',
  addIndex: 'Dodaj indeks',
  statementOnly:
    'zdefiniowany instrukcją (wyrażenie, kolejność lub warunek): niedostępny do edycji tutaj',
  foreignKeys: 'Klucze obce',
  refTable: 'Wskazuje na (tabelę)',
  refColumns: 'Jej kolumny',
  addKey: 'Dodaj klucz obcy',
  checks: 'Ograniczenia CHECK',
  expression: 'Warunek',
  addCheck: 'Dodaj ograniczenie CHECK',
  copyName: 'Nazwa kopii',
  withData: 'Razem z wierszami tabeli',
  preview: 'Pokaż instrukcje',
  back: 'Wróć do struktury',
  nothing: 'Nic nie zmieniono: nie ma czego zapisać.',
  changes: 'Zmiany',
  statements: 'Instrukcje',
  ops: {
    createTable: 'Utwórz tabelę',
    renameTable: 'Zmień nazwę tabeli',
    addColumn: 'Nowa kolumna',
    dropColumn: 'Usuń kolumnę',
    renameColumn: 'Zmień nazwę kolumny',
    changeColumn: 'Zmień kolumnę',
    changeKey: 'Klucz główny',
    addIndex: 'Nowy indeks',
    dropIndex: 'Usuń indeks',
    changeIndex: 'Zmień indeks',
    addForeignKey: 'Nowy klucz obcy',
    dropForeignKey: 'Usuń klucz obcy',
    changeForeignKey: 'Zmień klucz obcy',
    addCheck: 'Nowe ograniczenie CHECK',
    dropCheck: 'Usuń ograniczenie CHECK',
    changeCheck: 'Zmień ograniczenie CHECK',
  },
  danger: 'Może spowodować utratę danych',
  remark: 'Nie wygenerowano',
  transactional:
    'Wszystkie instrukcje wykonują się w jednej transakcji: jeśli jedna zawiedzie, nic nie zostanie zmienione.',
  notTransactional:
    'Ta baza danych zatwierdza każdą instrukcję tego typu osobno: jeśli jedna zawiedzie, wcześniejsze pozostają.',
  incomplete:
    'Część tej zmiany nie została wygenerowana (zobacz uwagi): nie można jej uruchomić w tej postaci. Otwórz ją jako skrypt i uzupełnij ręcznie – albo wróć i wprowadź mniej zmian.',
  understood: 'Przeczytałem oznaczone kroki: mogą spowodować utratę danych.',
  readOnly: 'To połączenie jest tylko do odczytu: nie można tutaj zmieniać struktury.',
  run: 'Uruchom',
  running: 'Uruchamianie…',
  toEditor: 'Otwórz jako skrypt',
  toEditorHint:
    'Nowa karta z instrukcjami do przejrzenia i edycji; kroki mogące spowodować utratę danych są tam zakomentowane',
  scriptHeader: (what) => `${what} – propozycja: przejrzyj, zmień i uruchom samodzielnie.`,
  cancel: 'Anuluj',
  close: 'Zamknij',
  done: (statements) =>
    `Gotowe: ${statements} ${pl(statements, 'instrukcja', 'instrukcje', 'instrukcji')}.`,
  failedAt: (at, of) => `Instrukcja ${at} z ${of} nie powiodła się:`,
  rolledBack: 'Wszystko zostało wycofane: nic się nie zmieniło.',
  partly: (done) =>
    done === 1
      ? 'Poprzednia instrukcja została zatwierdzona i pozostaje.'
      : pl(
          done,
          `Poprzednia ${done} instrukcja została zatwierdzona i pozostaje.`,
          `Poprzednie ${done} instrukcje zostały zatwierdzone i pozostają.`,
          `Poprzednich ${done} instrukcji zostało zatwierdzonych i pozostaje.`,
        ),
  problems: {
    noName: 'Tabela wymaga nazwy.',
    noColumns: 'Tabela musi mieć co najmniej jedną kolumnę.',
    columnNoName: 'Każda kolumna wymaga nazwy.',
    columnNoType: 'Każda kolumna wymaga typu.',
    duplicateColumn: 'Dwie kolumny mają tę samą nazwę.',
    indexNoColumns: 'Indeks musi zawierać co najmniej jedną kolumnę.',
    partNoName: 'Każdy indeks i każde ograniczenie CHECK wymaga nazwy.',
    unknownColumn: 'Indeks lub klucz obcy wskazuje kolumnę, której tabela nie posiada.',
    keyIncomplete:
      'Klucz obcy wymaga kolumn, tabeli docelowej oraz takiej samej liczby kolumn w tabeli docelowej.',
    checkEmpty: 'Ograniczenie CHECK wymaga warunku.',
    lineBreak:
      'Nazwy, typy, wartości domyślne i ograniczenia CHECK muszą mieścić się w jednym wierszu.',
  },
  source: {
    header: (name) => `Definicja ${name}: zmień ją i uruchom, aby zapisać.`,
    noReplace:
      'Ta baza danych nie potrafi zastąpić obiektu jedną instrukcją: najpierw go usuń, a potem uruchom tę definicję.',
    none: 'Baza danych nie udostępnia instrukcji dla tego obiektu.',
  },
};
