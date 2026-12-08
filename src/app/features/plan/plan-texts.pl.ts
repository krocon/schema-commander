import type { Translation } from '../../core/i18n/i18n';
import type { PLAN_EN } from './plan-texts';

export const PLAN_PL: Translation<typeof PLAN_EN> = {
  locale: 'pl',
  title: 'Plan wykonania',
  estimated: 'szacowany – nic nie zostało uruchomione',
  analyzed: 'z wykonaniem – instrukcja została uruchomiona i wycofana',
  loading: 'Odpytywanie bazy danych…',
  failed: (why) => `Brak planu: ${why}`,
  noStatement: 'W miejscu kursora nie ma żadnej instrukcji.',
  unknown:
    'Ten plan ma format nieznany aplikacji. Wyświetlany jest w postaci zwróconej przez bazę danych.',
  cut: 'Plan zawiera więcej operacji, niż pokazano.',
  operation: 'Operacja',
  object: 'Obiekt',
  estRows: 'Wiersze szac.',
  actRows: 'Wiersze',
  factor: 'Odchylenie',
  self: 'Czas własny',
  total: 'Czas łączny',
  cost: 'Koszt',
  buffers: 'Strony',
  loops: 'Pętle',
  expand: (op) => `Pokaż zawartość pod ${op}`,
  collapse: (op) => `Ukryj zawartość pod ${op}`,
  details: 'Szczegóły',
  noNode: 'Wybierz operację, aby zobaczyć informacje przekazane przez bazę danych.',
  hintsHeading: 'Warto sprawdzić',
  hintNote: 'Wskazówki, nie wyroki: ogólne reguły, które nie znają Twoich danych.',
  hints: {
    scanFilter:
      'Odczytywana jest cała tabela, a większość wierszy zostaje odrzucona: indeks na warunku może pomóc.',
    sortOnDisk: 'Sortowanie nie zmieściło się w pamięci i trafiło na dysk.',
    misestimate:
      'Liczba zwróconych wierszy różni się od szacunku co najmniej dziesięciokrotnie: statystyki mogą być nieaktualne.',
    manyLoops: 'Ta operacja wykonała się tysiąc razy lub częściej (wewnętrzna strona pętli).',
  },
  raw: 'Plan w postaci zwróconej przez bazę danych',
  showRaw: 'Pokaż surowy plan',
  hideRaw: 'Ukryj surowy plan',
  runAnalyze: 'Plan z wykonaniem…',
  runEstimate: 'Oszacuj ponownie',
  copy: 'Kopiuj jako tekst',
  copied: 'Skopiowano.',
  save: 'Zapisz surowy plan…',
  saved: (file) => `Zapisano jako ${file}.`,
  saveFailed: 'Nie udało się zapisać pliku.',
  close: 'Zamknij',
  analyzeTitle: 'Uruchomić instrukcję, aby uzyskać jej plan?',
  analyzeQuestion:
    'Aby dokonać pomiaru, baza danych uruchamia instrukcję. Aplikacja wycofuje ją po zakończeniu – ale instrukcja faktycznie działa wraz z blokadami, wyzwalaczami i efektami poza bazą danych.',
  analyzeYes: 'Uruchom i wycofaj',
};
