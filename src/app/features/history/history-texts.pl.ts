import type { Translation } from '../../core/i18n/i18n';
import type { HISTORY_EN } from './history-texts';

function pl(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  if (a === 1) return one;
  const mod10 = a % 10;
  const mod100 = a % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

export const HISTORY_PL: Translation<typeof HISTORY_EN> = {
  title: 'Historia',
  entries: (n) => `${n} ${pl(n, 'wpis', 'wpisy', 'wpisów')}`,
  searchPlaceholder: 'Szukaj…',
  searchLabel: 'Szukaj w historii',
  connection: 'Połączenie',
  allConnections: 'Wszystkie połączenia',
  failedOnly: 'tylko błędy',
  ownOnly: 'tylko własne',
  listLabel: 'Wykonane instrukcje',
  loading: 'Ładowanie…',
  nothingFound: 'Nic nie znaleziono.',
  loadMore: 'Załaduj więcej',
  previewLabel: 'Instrukcja z historii',
  deleteEntry: 'Usuń wpis',
  clear: 'Wyczyść historię…',
  copy: 'Kopiuj',
  inNewTab: 'W nowej karcie',
  runAgain: 'Uruchom ponownie',
  saveAsQuery: 'Zapisz jako zapytanie…',
  insert: 'Wstaw',
  clearTitle: 'Wyczyść historię',
  clearConnection: (name) => `Wszystkie wpisy połączenia „${name}” zostaną trwale usunięte.`,
  clearAll: 'Cała historia zostanie trwale usunięta.',
  panelSearch: 'Przeszukaj historię',
  reading: 'Odczytywanie historii…',
  noEntries: 'Brak wpisów.',
  recent: 'Ostatnio wykonane',
  whole: 'Cała historia…',
  failed: 'Błąd',
  cancelled: 'anulowano',
  rows: (n) => `${n} ${pl(n, 'wiersz', 'wiersze', 'wierszy')}`,
};
