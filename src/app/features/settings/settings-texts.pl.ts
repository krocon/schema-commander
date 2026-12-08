import type { Translation } from '../../core/i18n/i18n';
import type { SETTINGS_EN } from './settings-texts';

const pl = (n: number, one: string, few: string, many: string) => {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (abs === 1) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
};

export const SETTINGS_PL: Translation<typeof SETTINGS_EN> = {
  title: 'Ustawienia',
  search: 'Szukaj ustawień',
  groupsLabel: 'Grupy',
  found: (n) => `Znaleziono ${n} ${pl(n, 'ustawienie', 'ustawienia', 'ustawień')}`,
  nothingFound: 'Żadne ustawienie nie pasuje.',
  reset: 'Przywróć domyślne',
  resetOne: (label) => `Przywróć domyślną wartość „${label}”`,
  resetAll: 'Przywróć wszystkie…',
  resetAllTitle: 'Przywróć wszystkie ustawienia',
  resetAllQuestion:
    'Wszystkie ustawienia w tym oknie wrócą do wartości domyślnych. Własne skróty, motywy kolorów i połączenia pozostaną bez zmian.',
  export: 'Eksportuj…',
  import: 'Importuj…',
  exportTitle: 'Eksportuj ustawienia',
  importTitle: 'Importuj ustawienia',
  exportName: 'schema-commander-ustawienia.json',
  exported: 'Ustawienia zostały wyeksportowane. Plik nie zawiera haseł.',
  imported: 'Ustawienia zostały zaimportowane.',
  notSettings: 'Ten plik nie jest eksportem ustawień programu Schema Commander.',
  colorScheme: 'Motyw kolorów',
  chooseScheme: 'Wybierz…',
  shortcuts: 'Skróty klawiszowe',
  editShortcuts: 'Edytuj…',
  defaultValue: (value) => `Domyślnie: ${value}`,
  on: 'wł.',
  off: 'wył.',
  formatPreview: 'Podgląd',
  formatPreviewFailed: 'Brak podglądu: formater wymaga aplikacji desktopowej.',
  groups: {
    general: 'Ogólne',
    editor: 'Edytor',
    format: 'Formatowanie',
    result: 'Wynik',
    run: 'Wykonywanie',
    history: 'Historia',
    security: 'Bezpieczeństwo',
  },
  labels: {
    updateCheck: 'Sprawdzaj aktualizacje przy uruchomieniu',
    language: 'Język',
    editorFontFamily: 'Czcionka',
    editorFontSize: 'Rozmiar czcionki (px)',
    editorTabWidth: 'Szerokość tabulatora',
    editorWordWrap: 'Zawijaj długie linie',
    editorLineNumbers: 'Numery linii',
    editorSuggest: 'Podpowiadaj podczas pisania',
    completionKeywordCase: 'Wielkość liter słów kluczowych autouzupełniania',
    formatKeywordCase: 'Słowa kluczowe',
    formatIndent: 'Spacje na poziom wcięcia',
    formatWidth: 'Szerokość linii',
    formatComma: 'Przecinek w łamanej liście',
    formatAndOr: 'AND / OR w łamanym warunku',
    formatBlankLines: 'Puste linie między instrukcjami',
    resultFontSize: 'Rozmiar czcionki (px)',
    resultRowHeight: 'Wysokość wiersza (px)',
    nullText: 'Wyświetlaj NULL jako',
    groupDigits: 'Grupuj cyfry w liczbach',
    resultPlacement: 'Położenie wyniku',
    copyHeader: 'Kopiuj z nazwami kolumn',
    editLock: 'Nie nadpisuj zmian innych użytkowników',
    copyNullAs: 'NULL w kopiowanym tekście',
    csvDelimiter: 'Separator CSV',
    stopOnError: 'Zatrzymaj skrypt przy pierwszym błędzie',
    keepResults: 'Zachowuj wyniki wcześniejszych uruchomień',
    statementTimeoutSec: 'Limit czasu na instrukcję (sekundy)',
    monitorIntervalSec: 'Monitor serwera: odświeżaj co … sekund',
    paramsEnabled: 'Pytaj o wartości parametrów',
    autoCommit: 'Automatyczne zatwierdzanie w nowych kartach',
    txWarnMinutes: 'Ostrzegaj o otwartej transakcji po (minutach)',
    historyEnabled: 'Zapisuj instrukcje w historii',
    historyMaxEntries: 'Maksymalna liczba wpisów',
    historyMaxDays: 'Liczba dni przechowywania wpisu',
    confirmDangerous: 'Pytaj przed instrukcjami destrukcyjnymi',
    showSystemSchemas: 'Pokaż schematy systemowe w drzewie',
  },
  help: {
    updateCheck:
      'Sprawdza najnowsze wydanie na GitHub, co najwyżej raz dziennie. Żadne dane o Tobie nie są wysyłane i nic nie jest instalowane – nowsza wersja pojawia się tylko na pasku stanu.',
    language: 'Natychmiast zmienia wszystkie teksty, także w otwartych oknach i edytorze.',
    editorFontFamily:
      'Czcionka zainstalowana na tym komputerze; puste = domyślna czcionka edytora.',
    editorFontSize: '',
    editorTabWidth: 'Liczba kolumn zajmowanych przez znak tabulacji.',
    editorWordWrap: '',
    editorLineNumbers: '',
    editorSuggest:
      'Tabele, kolumny i słowa kluczowe pasujące w miejscu kursora; Ctrl+Spacja wywołuje je w dowolnym momencie.',
    completionKeywordCase: '',
    formatKeywordCase:
      'Tylko słowa będące słowami kluczowymi w danym miejscu; nazwy, ciągi znaków i komentarze pozostają bez zmian.',
    formatIndent: '',
    formatWidth:
      'Lista, warunek lub nawias zostaje w jednej linii, dopóki się mieści; w przeciwnym razie każdy element dostaje osobną linię.',
    formatComma: '',
    formatAndOr: '',
    formatBlankLines: '',
    resultFontSize: '',
    resultRowHeight: '',
    nullText:
      'Dotyczy wyłącznie wyświetlania w tabeli; kopiowanie i eksport mają osobne ustawienie.',
    groupDigits: 'Tylko w tabeli, nigdy w kopiowanych ani eksportowanych wartościach.',
    resultPlacement: 'Pod edytorem lub obok niego, dla wszystkich kart.',
    copyHeader: 'Pierwszy wiersz z nazwami kolumn.',
    editLock:
      'Podczas zapisu edytowanych komórek sprawdzane jest, czy nadal zawierają odczytaną wartość; wiersz zmieniony przez kogoś innego jest zgłaszany, a nie nadpisywany.',
    copyNullAs: '',
    csvDelimiter: '',
    stopOnError: 'Pozostała część skryptu zostaje pominięta.',
    keepResults:
      'Każde uruchomienie tworzy nowe karty wyników; starsze pozostają otwarte do czasu zamknięcia (najwyżej 20 nieprzypiętych).',
    statementTimeoutSec: '0 = bez limitu czasu.',
    monitorIntervalSec: '0 = tylko ręcznie. Wstrzymywane, gdy monitor nie jest widoczny.',
    paramsEnabled:
      ':name, ${name}, $1 lub ? w instrukcji: wartości są pobierane w oknie i wysyłane osobno od treści zapytania. Aktywne składnie wybiera się dla każdego połączenia w tym oknie.',
    autoCommit:
      'Wyłączone: nowe karty zaczynają w trybie ręcznego zatwierdzania; zmiany pozostają otwarte aż do wykonania COMMIT.',
    txWarnMinutes: '0 = nigdy.',
    historyEnabled: 'Tylko instrukcje – nigdy wyniki ani hasła. Pozostaje na tym komputerze.',
    historyMaxEntries: '',
    historyMaxDays: '0 = bez limitu wieku.',
    confirmDangerous:
      'UPDATE lub DELETE bez WHERE, DROP, TRUNCATE… również na połączeniach bez ochrony.',
    showSystemSchemas: '',
  },
  choices: {
    language: {
      system: 'System',
      de: 'Deutsch',
      en: 'English',
      fr: 'Français',
      es: 'Español',
      pl: 'Polski',
      ru: 'Русский',
    },
    editorLineNumbers: { absolute: 'Bezwzględne', relative: 'Względem kursora', off: 'Wyłączone' },
    completionKeywordCase: { upper: 'SELECT', lower: 'select' },
    formatKeywordCase: { upper: 'SELECT', lower: 'select', preserve: 'Bez zmian' },
    formatComma: { trailing: 'Na końcu linii', leading: 'Na początku linii' },
    formatAndOr: { leading: 'Na początku linii', trailing: 'Na końcu linii' },
    nullText: { NULL: 'NULL', '∅': '∅', '(null)': '(null)', '': 'puste' },
    resultPlacement: { bottom: 'Pod edytorem', right: 'Obok edytora' },
    copyNullAs: { '': 'puste', NULL: 'NULL', '\\N': '\\N' },
    csvDelimiter: { ',': 'Przecinek', ';': 'Średnik', '\t': 'Tabulator' },
  },
};
