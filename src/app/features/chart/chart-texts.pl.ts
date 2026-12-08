import type { Translation } from '../../core/i18n/i18n';
import type { CHART_EN } from './chart-texts';

const pl = (n: number, one: string, few: string, many: string): string => {
  const a = Math.abs(n);
  if (a === 1) return one;
  const m10 = a % 10;
  const m100 = a % 100;
  return m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? few : many;
};

export const CHART_PL: Translation<typeof CHART_EN> = {
  chart: 'Wykres',
  table: 'Tabela',
  showChart: 'Pokaż wynik jako wykres',
  showTable: 'Pokaż wynik jako tabelę',
  settings: 'Ustawienia wykresu',
  kind: 'Typ',
  kinds: { line: 'Liniowy', bar: 'Słupkowy', scatter: 'Punktowy' },
  x: 'X',
  rowNumber: '(numer wiersza)',
  values: 'Wartości',
  valuesChosen: (n) => `${n} ${pl(n, 'kolumna', 'kolumny', 'kolumn')}`,
  group: 'Grupuj według',
  none: '(brak)',
  agg: 'Wiele wartości',
  aggs: { sum: 'Suma', avg: 'Średnia', count: 'Liczba', min: 'Minimum', max: 'Maksimum' },
  sort: 'Kolejność',
  sorts: {
    none: 'Jak w wyniku',
    label: 'Według nazwy',
    valueDesc: 'Od największych',
    valueAsc: 'Od najmniejszych',
  },
  log: 'Skala logarytmiczna',
  stacked: 'Skumulowany',
  zoomIn: 'Powiększ',
  zoomOut: 'Pomniejsz',
  left: 'Przesuń w lewo',
  right: 'Przesuń w prawo',
  reset: 'Pokaż wszystko',
  zoomHint:
    'Przeciągnij po wykresie, aby powiększyć zakres; dwukrotne kliknięcie przywraca pełny widok.',
  saveSvg: 'Zapisz jako SVG…',
  copySvg: 'Kopiuj jako SVG',
  saved: (file) => `Zapisano: ${file}`,
  copied: 'Skopiowano.',
  saveFailed: 'Operacja nie powiodła się.',
  legend: 'Serie',
  hide: (name) => `Ukryj ${name}`,
  show: (name) => `Pokaż ${name}`,
  working: 'Wczytywanie wyniku…',
  waiting: 'Wykres pojawi się po zakończeniu instrukcji.',
  nothing: 'Nie ma tu nic do narysowania: wykres wymaga kolumny liczbowej.',
  chooseValues: 'Wybierz co najmniej jedną kolumnę wartości.',
  tooMany: 'Za dużo punktów na wykres: zagreguj dane w zapytaniu lub wybierz mniej kolumn.',
  noPoints: 'Brak punktów: wybrane kolumny nie zawierają liczb.',
  thinned: (shown, of) => `Narysowano ${shown} z ${of} punktów (bez utraty szczytów)`,
  nulls: (n) => `${n} wartości NULL tworzy przerwy`,
  skipped: (n) => `Pominięto ${n} wartości (brak liczby lub brak X)`,
  cutGroups: (n, max) =>
    `Pominięto ${n} kolejnych grup (maksymalnie ${max} ${pl(max, 'seria', 'serie', 'serii')})`,
  cutCategories: (n) => `Pominięto ${n} kolejnych kategorii`,
  described: (kind, series, points) => `Wykres (${kind}) dla ${series}; liczba punktów: ${points}.`,
  range: (name, min, max) => `${name}: od ${min} do ${max}.`,
  tableHint: 'Wartości znajdują się w tabeli wyników.',
  fileName: 'wykres',
};
