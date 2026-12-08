import type { Translation } from '../../core/i18n/i18n';
import type { PARAM_EN } from './param-texts';

function pl(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  if (a === 1) return one;
  const mod10 = a % 10;
  const mod100 = a % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

export const PARAM_PL: Translation<typeof PARAM_EN> = {
  title: 'Parametry',
  intro:
    'Wartości są wysyłane do bazy danych osobno od instrukcji; nigdy nie stają się częścią jej treści.',
  value: (name) => `Wartość parametru ${name}`,
  type: (name) => `Typ parametru ${name}`,
  listHint: 'Jeden wpis w wierszu lub oddzielone przecinkami.',
  run: 'Uruchom',
  types: {
    auto: 'Automatycznie',
    text: 'Tekst',
    number: 'Liczba',
    date: 'Data',
    bool: 'Tak / nie',
    list: 'Lista',
    null: 'NULL',
  },
  reads: {
    text: 'tekst',
    int: 'liczba całkowita',
    decimal: 'liczba',
    bool: 'tak / nie',
    date: 'data',
    datetime: 'data i czas',
    null: 'NULL',
    list: (n) => `${n} ${pl(n, 'wpis', 'wpisy', 'wpisów')}`,
  },
  problems: {
    missing: (name) => `${name} nie ma wartości.`,
    number: (name) => `${name} nie jest liczbą (np. 42 lub 3.14).`,
    date: (name) => `${name} nie jest datą (np. 2026-11-11 lub 11.11.2026, z godziną 12:30).`,
    bool: (name) => `${name} nie jest ani tak, ani nie (true, false, 1, 0).`,
  },
  forms: 'Co jest traktowane jako parametr dla tego połączenia',
  formsReset: 'Domyślne',
  none: 'Przy tych formatach instrukcja nie ma parametrów. „Uruchom” wykona ją dokładnie tak, jak jest zapisana.',
  noValues: 'Nie ma jeszcze wartości, z którymi można uruchomić ponownie.',
  notBound: (name) => `Nie uruchomiono: ${name} nie ma użytecznej wartości.`,
  with: (values) => `z ${values}`,
};
