import type { Translation } from '../../core/i18n/i18n';
import type { TABS_EN } from './tabs-texts';

function pl(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  if (a === 1) return one;
  const m10 = a % 10;
  const m100 = a % 100;
  return m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? few : many;
}

export const TABS_PL: Translation<typeof TABS_EN> = {
  errorCode: 'Kod',
  errorDetail: 'Szczegóły',
  errorHint: 'Wskazówka',
  errorContext: 'Kontekst',
  errorObject: 'Obiekt',
  errorGoTo: 'Przejdź do miejsca',
  errorCopy: 'Kopiuj komunikat',
  errorShowTable: (table) => `Szczegóły tabeli ${table}`,
  editorLabel: (title) => `Edytor SQL: ${title}`,
  loadingText: 'Wczytywanie tekstu…',
  resultWidth: 'Szerokość obszaru wyników',
  resultHeight: 'Wysokość obszaru wyników',
  result: 'Wynik',
  results: 'Wyniki',
  messages: 'Komunikaty',
  compareTitle: (left, right) => `${left} ↔ ${right}`,
  pinResult: 'Przypnij: zachowaj ten wynik przy kolejnym uruchomieniu',
  unpinResult: 'Odepnij: ten wynik zniknie przy kolejnym uruchomieniu',
  closeResult: 'Zamknij ten wynik',
  renameResult: 'Nazwa wyniku',
  renameHint: 'Dwukrotne kliknięcie lub F2 zmienia nazwę',
  pinnedMark: 'przypięty',
  compareMark: 'porównanie',
  keptUsage: (results, size) =>
    `${results} ${pl(results, 'zachowany wynik', 'zachowane wyniki', 'zachowanych wyników')} · ${size}`,
  releaseKept: 'Zamknij zachowane wyniki',
  releaseKeptHint: 'Zamyka wszystkie zachowane wyniki w tej karcie i zwalnia ich pamięć',
  noMessages: 'Brak komunikatów.',
  runningNow: 'Uruchamianie…',
  cancelledNow: 'Anulowano.',
  noResult: 'Brak wyników.',

  rows: (n, rows) => `${rows} ${pl(n, 'wiersz', 'wiersze', 'wierszy')}`,
  rowsChanged: (n, rows) =>
    `${rows} ${pl(n, 'wiersz zmieniony', 'wiersze zmienione', 'wierszy zmienionych')}`,
  truncated: ' (obcięto)',
  error: 'Błąd',
  cancelled: 'Anulowano',
  notRun: 'Nie uruchomiono',
  ready: 'Gotowe',
  resultNotKept: (rows, kept) =>
    `Ten wynik (${rows} ${pl(rows, 'wiersz', 'wiersze', 'wierszy')}) nie został zachowany: jedno uruchomienie zachowuje ${pl(kept, 'pierwszy wynik', `pierwsze ${kept} wyniki`, `pierwszych ${kept} wyników`)}. Uruchom instrukcję osobno, aby go zobaczyć.`,
  position: (at, total) => ` (${at} z ${total})`,
  rowsRead: (rows) => ` · odczytano wierszy: ${rows}`,
  statements: (n) => `${n} ${pl(n, 'instrukcja', 'instrukcje', 'instrukcji')}`,
  executed: (n) => `${n} ${pl(n, 'wykonana', 'wykonane', 'wykonanych')}`,
  withError: (n) => `${n} z błędem`,
  someCancelled: (n) => `${n} ${pl(n, 'anulowana', 'anulowane', 'anulowanych')}`,
  someNotRun: (n) => `${n} ${pl(n, 'niewykonana', 'niewykonane', 'niewykonanych')}`,

  txUnknown: 'Transakcja: stan nieznany (serwer nie odpowiedział)',
  txFailed: (lasted) =>
    `Transakcja nie powiodła się – możliwe jest tylko wycofanie (otwarta od ${lasted})`,
  txOpen: (lasted, statements, holdsLocks) =>
    `Transakcja otwarta od ${lasted} · ${statements} ${pl(statements, 'instrukcja', 'instrukcje', 'instrukcji')}${holdsLocks ? ' – utrzymuje blokady' : ''}`,
  closeQuestion: (what, tabs) =>
    `${what} ma ${tabs === 1 ? 'otwartą transakcję' : `${tabs} ${pl(tabs, 'kartę', 'karty', 'kart')} z otwartą transakcją`}. Niezatwierdzone zmiany zostaną utracone.`,
  theTab: (title) => `Karta „${title}”`,
  openTransaction: 'Otwarta transakcja',
  commit: 'Zatwierdź',
  rollback: 'Wycofaj',
  txNotEnded: (problem) => `Nie udało się zakończyć transakcji: ${problem}`,
  txBlocksSwitch:
    'Ta karta ma otwartą transakcję: najpierw zatwierdź ją lub wycofaj, a dopiero potem zmień połączenie.',
  connectionLostInTx:
    'Połączenie zostało utracone w trakcie transakcji. Niezatwierdzone zmiany zostały wycofane lub ich stan jest nieznany – sprawdź to.',
  txCommitted: 'Transakcja zatwierdzona',
  txRolledBack: 'Transakcja wycofana',

  untitled: 'Zapytanie',
  utf8WithBom: 'UTF-8 z BOM',
  allFiles: 'Wszystkie pliki',
  openSqlFile: 'Otwórz plik SQL',
  saveSqlFile: 'Zapisz plik SQL',
  savedAsUtf8: (file) =>
    `Plik ${file} został zapisany jako UTF-8: poprzednie kodowanie nie obsługuje wszystkich znaków w tekście.`,
};
