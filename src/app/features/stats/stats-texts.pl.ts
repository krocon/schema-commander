import type { Translation } from '../../core/i18n/i18n';
import type { STATS_EN } from './stats-texts';

const digits = (s: string) => {
  const d = String(s).replace(/\D/g, '');
  return d ? Number(d) : 0;
};

const pl = (n: number, one: string, few: string, many: string) => {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (abs === 1) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
};

export const STATS_PL: Translation<typeof STATS_EN> = {
  labels: {
    cells: 'Liczba',
    nonNull: 'Nie-NULL',
    distinct: 'Unikalne',
    sum: 'Suma',
    mean: 'Średnia',
    min: 'Min',
    max: 'Maks.',
    first: 'Pierwszy',
    last: 'Ostatni',
    span: 'Zakres',
    shortest: 'Najkrótszy',
    longest: 'Najdłuższy',
  },
  working: '…',
  region: 'Statystyki zaznaczenia',
  copyHint: (label) => `Kopiuj: ${label}`,
  copied: (label) => `Skopiowano: ${label}.`,
  ignored: (n) =>
    pl(
      n,
      '1 komórka nie jest liczbą',
      `${n} komórki nie są liczbami`,
      `${n} komórek nie jest liczbami`,
    ),
  moreThan: (n) => `ponad ${n}`,
  days: (n) => `${n} ${pl(digits(n), 'dzień', 'dni', 'dni')}`,
  chars: (n) => `${n} ${pl(digits(n), 'znak', 'znaki', 'znaków')}`,
  noSum: 'Zaznaczenie nie ma sumy: brak w nim liczb.',
  noCell: 'Najpierw wybierz komórkę: jej kolumna zostanie podsumowana.',
  summaryTitle: (column) => `Kolumna ${column}`,
  summaryWorking: 'Odczytywanie kolumny…',
  summaryFailed: (why) => `Nie udało się podsumować kolumny: ${why}`,
  figure: 'Wskaźnik',
  value: 'Wartość',
  inStatus: 'Pasek stanu',
  inStatusHint: (label) => `Pokaż „${label}” na pasku stanu`,
  copy: 'Kopiuj',
  top: 'Najczęstsze wartości',
  topPartial: 'Kolumna ma bardzo wiele różnych wartości: na liście może niektórych brakować.',
  times: 'Liczba',
  share: 'Udział',
  nullValue: 'NULL',
  emptyText: '(puste)',
  close: 'Zamknij',
};
