import type { BackupTexts } from './backup-texts';

export const BACKUP_PL: BackupTexts = {
  backupTitle: (connection) => `Kopia zapasowa: ${connection}`,
  restoreTitle: (connection) => `Przywróć do ${connection}`,
  checking: 'Wyszukiwanie narzędzi bazy danych…',
  tool: 'Narzędzie',
  found: (version) => `znaleziono: ${version}`,
  notFound: (name) => `${name} nie jest dostępny na tym komputerze.`,
  whereToGet: {
    postgres:
      'Jest dostarczane z PostgreSQL i jego narzędziami klienckimi (pakiety „postgresql-client” lub „libpq”). Ta aplikacja niczego nie pobiera.',
    mysql:
      'Jest dostarczane z MySQL lub MariaDB i ich narzędziami klienckimi (pakiety „mysql-client” lub „mariadb-client”). Ta aplikacja niczego nie pobiera.',
  },
  path: (name) => `Pełna ścieżka do ${name}`,
  pathHint: 'Pozostaw puste, aby szukać w domyślnych lokalizacjach.',
  checkAgain: 'Szukaj ponownie',
  older: (tool, server) =>
    `Narzędzie jest w wersji ${tool}, a serwer w wersji ${server}: starsze narzędzie może nie zapisać wszystkiego, co zawiera serwer.`,
  noTool: {
    sqlserver:
      'SQL Server nie ma narzędzia uruchamianego przez tę aplikację: prosty eksport poniżej zapisuje tabele i wiersze jako SQL.',
    sqlite:
      'Baza danych SQLite to jeden plik: jest kopiowany w spójny sposób nawet w trakcie używania.',
  },
  scope: 'Zakres',
  wholeDatabase: 'Cała baza danych',
  onlySchemas: (names) => `Tylko schemat ${names}`,
  onlyTables: (names) => `Tylko tabela ${names}`,
  content: 'Zawartość',
  contents: { all: 'Struktura i wiersze', structure: 'Tylko struktura', data: 'Tylko wiersze' },
  format: 'Format',
  formats: {
    sql: 'SQL (tekst)',
    custom: 'Archiwum pg_dump (skompresowane)',
    directory: 'Folder pg_dump',
  },
  gzip: 'Kompresuj (.gz)',
  noOwner: 'Bez właścicieli i uprawnień',
  inserts: 'Instrukcje INSERT zamiast COPY (wolniejsze, bardziej przenośne)',
  start: 'Utwórz kopię…',
  saveTitle: 'Zapisz kopię zapasową jako',
  simple: 'Prosty eksport',
  simpleHint:
    'Zapisywany przez tę aplikację, bez narzędzi bazy danych: tabele jednego schematu jako instrukcje CREATE i INSERT. Pomijane: uprawnienia, sekwencje, kolumny identity, komentarze, rutyny.',
  simpleSchema: 'Schemat',
  simpleData: 'Z wierszami',
  simpleStart: 'Prosty eksport…',
  sqliteCopy: 'Kopiuj plik bazy danych…',
  copied: (size) => `Skopiowano: ${size}.`,
  file: 'Plik',
  chooseFile: 'Wybierz plik…',
  chooseFolder: 'Wybierz folder (pg_dump)…',
  openTitle: 'Kopia zapasowa do przywrócenia',
  kinds: {
    sql: 'SQL (tekst)',
    sqlGzip: 'SQL (tekst), skompresowany',
    pgCustom: 'archiwum pg_dump',
    pgDirectory: 'folder pg_dump',
  },
  notForThis:
    'Ten plik nie jest kopią zapasową, którą można przywrócić do tej bazy danych za pomocą jej narzędzi.',
  options: 'Opcje',
  clean: 'Usuń obiekty z kopii przed ich ponownym utworzeniem',
  singleTransaction: 'W jednej transakcji: wszystko albo nic',
  stopOnError: 'Zatrzymaj przy pierwszym błędzie',
  writesInto: (database, connection) =>
    `To zapisze dane w bazie „${database}” połączenia ${connection}: wykonane zostanie wszystko, co znajduje się w pliku.`,
  trustFile:
    'Przywracaj tylko zaufane pliki: tekstowa kopia zapasowa może zawierać polecenia narzędzia uruchamiające programy na tym komputerze.',
  readOnly: 'To połączenie działa tylko do odczytu: nic nie zostanie do niego przywrócone.',
  typeName: (name) => `Wpisz nazwę połączenia, aby kontynuować: ${name}`,
  typedName: 'Nazwa połączenia',
  understood: 'Rozumiem, że ta operacja zmienia bazę danych.',
  restore: 'Przywróć',
  output: 'Komunikaty narzędzia',
  running: 'Wykonywanie…',
  cancel: 'Anuluj',
  stop: 'Zatrzymaj',
  close: 'Zamknij',
  done: (size) => `Gotowe: ${size}.`,
  doneWarnings: 'Gotowe – z błędami zignorowanymi przez narzędzie: przeczytaj jego komunikaty.',
  stopped: 'Zatrzymano: nie pozostawiono żadnych plików.',
  failed: 'Niepowodzenie:',
};
