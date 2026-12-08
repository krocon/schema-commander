import type { Translation } from '../../core/i18n/i18n';
import type { IMPORT_EN } from './import-texts';

const pl = (n: number, one: string, few: string, many: string): string => {
  const a = Math.abs(n);
  if (a === 1) return one;
  const m10 = a % 10;
  const m100 = a % 100;
  return m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? few : many;
};

export const IMPORT_PL: Translation<typeof IMPORT_EN> = {
  title: 'Importuj połączenia',
  source: 'Źródło',
  chooseFile: 'Wybierz plik…',
  read: 'Wczytaj',
  found: 'Znalezione połączenia',
  nameTaken: 'Nazwa zajęta',
  nameTakenHint: 'Ta nazwa jest już zajęta; nowe połączenie otrzyma numer',
  takePassword: 'Pobierz hasło',
  imported: (n) => `Zaimportowano ${n} ${pl(n, 'połączenie', 'połączenia', 'połączeń')}.`,
  exportOwn: 'Eksportuj własne połączenia…',
  run: 'Importuj',
  chooseFileTitle: 'Wybierz plik z połączeniami',
  allFiles: 'Wszystkie pliki',
  exportTitle: 'Eksportuj połączenia',
  exportFileName: 'polaczenia.json',
  sources: {
    pgpass: {
      label: '~/.pgpass (PostgreSQL)',
      hint: 'Hasła są tam zapisane otwartym tekstem i mogą zostać pobrane.',
    },
    'pg-service': { label: '~/.pg_service.conf (PostgreSQL)', hint: '' },
    'my-cnf': { label: '~/.my.cnf (MySQL, MariaDB)', hint: '' },
    dbeaver: {
      label: 'DBeaver (data-sources.json)',
      hint: 'DBeaver szyfruje użytkowników i hasła oddzielnie; nie są one odczytywane.',
    },
    datagrip: {
      label: 'DataGrip / JetBrains (dataSources.xml)',
      hint: 'Znajduje się w folderze .idea projektu; IDE przechowuje hasła w pęku kluczy.',
    },
    environment: {
      label: 'Zmienne środowiskowe (PG*, MYSQL_*)',
      hint: 'Takie, jakie były w chwili uruchomienia aplikacji.',
    },
    own: { label: 'Eksport ze Schema Commander', hint: 'Nigdy nie zawiera haseł.' },
  },
  nothingThere: 'Nie znaleziono tam żadnego połączenia do zaimportowania.',
  selected: (n, total) => `Wybrano ${n} z ${total}`,
  withPassword: (n) => `${n} z hasłem (do pęku kluczy)`,
  incomplete: (n) => `${n} ${pl(n, 'niekompletne', 'niekompletne', 'niekompletnych')}`,
  userMissing: 'Brak użytkownika – uzupełnij go w oknie po imporcie.',
  hostMissing: 'Brak hosta.',
  pathMissing: 'Brak ścieżki pliku.',
};
