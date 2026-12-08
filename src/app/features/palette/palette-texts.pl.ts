import type { Translation } from '../../core/i18n/i18n';
import type { PALETTE_EN } from './palette-texts';

function pl(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  if (a === 1) return one;
  const mod10 = a % 10;
  const mod100 = a % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

export const PALETTE_PL: Translation<typeof PALETTE_EN> = {
  title: 'Paleta poleceń',
  search: 'Szukaj polecenia',
  placeholder: 'Szukaj polecenia…',
  commands: 'Polecenia',
  none: 'Żadne polecenie nie pasuje.',
  count: (n) => `${n} ${pl(n, 'polecenie', 'polecenia', 'poleceń')}`,
  gotoTitle: 'Przejdź do dowolnego elementu',
  gotoSearch: 'Szukaj tabel, widoków, podprogramów, kart i połączeń',
  gotoPlaceholder:
    'Przejdź do… (t: tabele, c: kolumny, f: podprogramy, q: zapisane zapytania, @ połączenia, > polecenia)',
  gotoList: 'Trafienia',
  gotoNone: 'Nic nie pasuje.',
  gotoReading: 'Odczytywanie nazw w bazie danych…',
  gotoNoSaved: 'Żadne zapisane zapytanie nie pasuje.',
  gotoSavedKeys: 'Enter: otwórz · Alt+Enter: wstaw tekst · Ctrl/⌘+Enter: otwórz i uruchom',
  gotoCount: (n) => `${n} ${pl(n, 'trafienie', 'trafienia', 'trafień')}`,
  gotoCountOf: (shown, all) =>
    `${shown} z ${all} ${all === 1 ? 'trafienia' : 'trafień'} – wpisz więcej, aby zawęzić`,
  gotoKeys:
    'Enter: otwórz · Shift+Enter: szczegóły · Alt+Enter: wstaw nazwę · Ctrl/⌘+Enter: SELECT · Ctrl/⌘+Shift+Enter: pokaż w drzewie',
  kinds: {
    table: 'Tabela',
    view: 'Widok',
    matview: 'Widok zmaterializowany',
    routine: 'Podprogram',
    sequence: 'Sekwencja',
    column: 'Kolumna',
    tab: 'Otwarta karta',
    connection: 'Połączenie',
    saved: 'Zapisane zapytanie',
  },
  icons: {
    table: 'T',
    view: 'V',
    matview: 'M',
    routine: 'ƒ',
    sequence: '#',
    column: 'c',
    tab: '▭',
    connection: '@',
    saved: 'Q',
  },
};
