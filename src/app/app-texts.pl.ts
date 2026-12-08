import type { Translation } from './core/i18n/i18n';
import type { APP_EN } from './app-texts';

export const APP_PL: Translation<typeof APP_EN> = {
  noStar:
    'Brak * do rozwinięcia w miejscu kursora lub kolumny powiązanych tabel są nieznane (czy połączenie jest otwarte?).',
  toolbar: 'Pasek narzędzi',
  toggleSidebar: 'Pokaż lub ukryj pasek boczny',
  runHint: 'Wykonaj zaznaczenie lub instrukcję pod kursorem',
  run: 'Wykonaj',
  runScriptHint: 'Wykonaj cały skrypt',
  script: 'Skrypt',
  cancelHint: 'Anuluj wykonywaną instrukcję',
  manualCommitHint: 'Ręczne zatwierdzanie: zmiany pozostają otwarte do ich zatwierdzenia',
  autoCommitHint: 'Auto-commit: każda instrukcja obowiązuje natychmiast',
  txManual: 'Tx: ręcznie',
  txAuto: 'Tx: auto',
  commitHint: 'Zatwierdź transakcję',
  commit: 'Zatwierdź',
  rollbackHint: 'Wycofaj transakcję',
  rollback: 'Wycofaj',
  notConnected: 'niepołączono',
  tlsUncheckedHint: 'Certyfikat serwera nie jest weryfikowany',
  tlsUnchecked: 'TLS niezweryfikowane',
  palette: 'Paleta poleceń',
  colorScheme: 'Wybierz motyw kolorystyczny',
  sidebar: 'Pasek boczny',
  sidebarView: 'Widok paska bocznego',
  databaseHint: 'Połączenia i schemat',
  database: 'Baza danych',
  historyHint: 'Ostatnio wykonane instrukcje',
  history: 'Historia',
  savedHint: 'Zapisane zapytania',
  saved: 'Zapisane',
  sidebarWidth: 'Szerokość paska bocznego',
  revealExport: 'Pokaż w menedżerze plików',
  dismissExport: 'Zamknij komunikat eksportu',
  caret: (line, column) => `Wiersz ${line}, kolumna ${column}`,
  copyAs: 'Kopiuj jako',
  dropHint: 'Upuść tutaj plik SQL',
  hostKeyTitle: 'Nieznany serwer SSH',
  hostKeyMessage: (host, keyType, fingerprint) =>
    `${host} przedstawia klucz ${keyType} ${fingerprint}. Czy odcisk klucza zgadza się z serwerem? Zaufaj mu tylko wtedy – zostanie zapamiętany i sprawdzany przy kolejnych połączeniach.`,
  trust: 'Zaufaj',
  txStillOpen:
    'Transakcja jest nadal otwarta: najpierw ją zatwierdź lub wycofaj, a potem wróć do auto-commit.',
  noTransactions:
    'Ta baza danych nie obsługuje transakcji: każda instrukcja jest utrwalana od razu po wykonaniu.',
  historyConnectionOn: 'Historia ponownie zapisuje instrukcje dla tego połączenia.',
  historyConnectionOff: 'Historia nie zapisuje już instrukcji dla tego połączenia.',
  historyOn: 'Historia jest włączona.',
  historyOff: 'Historia jest wyłączona.',
  confirmDangerousOn: 'Destrukcyjne instrukcje ponownie wymagają potwierdzenia wszędzie.',
  confirmDangerousOff:
    'Destrukcyjne instrukcje nie wymagają już potwierdzenia na niechronionych połączeniach. Chronione połączenia nadal pytają.',
  zen: (zenHint, paletteHint) =>
    `Tryb Zen: tylko zapytania.${zenHint} go kończy, paleta poleceń${paletteHint} pozostaje dostępna.`,
  commitFailed: (problem) => `Zatwierdzanie nie powiodło się: ${problem}`,
  rollbackFailed: (problem) => `Wycofywanie nie powiodło się: ${problem}`,
  theWindow: 'Okno',
  editorNotEmpty:
    'Edytor nie jest pusty: historia nie zastępuje wpisanego tekstu. Otwórz historię, aby wstawić instrukcję.',
};
