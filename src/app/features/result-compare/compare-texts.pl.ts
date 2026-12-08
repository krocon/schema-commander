import type { Translation } from '../../core/i18n/i18n';
import type { COMPARE_EN } from './compare-texts';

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

export const COMPARE_PL: Translation<typeof COMPARE_EN> = {
  title: 'Porównaj wyniki',
  left: 'Lewa',
  right: 'Prawa',
  rowsOf: (rows) => `${rows} ${pl(digits(rows), 'wiersz', 'wiersze', 'wierszy')}`,
  match: 'Dopasuj wiersze według',
  byKey: 'kolumn kluczowych',
  byPosition: 'ich pozycji',
  keys: 'Klucz',
  ignore: 'Ignoruj',
  column: 'Kolumna',
  columns: 'Kolumny',
  tolerances: 'Uznaj za równe',
  trim: 'Tekst różniący się wyłącznie białymi znakami na początku lub końcu',
  ignoreCase: 'Tekst różniący się wyłącznie wielkością liter',
  round: 'Liczby równe po zaokrągleniu do',
  decimals: 'miejsc po przecinku',
  decimalsLabel: 'Miejsca po przecinku',
  leftColumnsOnly: (names) => `Tylko w lewym wyniku, nieporównywane: ${names}`,
  rightColumnsOnly: (names) => `Tylko w prawym wyniku, nieporównywane: ${names}`,
  pairedByPosition:
    'Żadna nazwa kolumny nie występuje w obu wynikach: kolumny zostały sparowane według pozycji.',
  problems: {
    same: 'Wybierz dwa różne wyniki.',
    noColumns: 'Wyniki nie mają żadnej wspólnej kolumny.',
    noKey: 'Wybierz co najmniej jedną kolumnę kluczową lub porównuj według pozycji.',
  },
  tooFew:
    'Karta potrzebuje dwóch wyników do porównania: przypnij jeden i uruchom ponownie, albo uruchom skrypt.',
  compare: 'Porównaj',
  cancel: 'Anuluj',
  close: 'Zamknij',
  stop: 'Zatrzymaj',
  progress: (percent) => `Porównywanie… ${percent} %`,
  bar: 'Porównanie',
  figures: {
    same: 'takie same',
    changed: 'zmienione',
    leftOnly: 'tylko po lewej',
    rightOnly: 'tylko po prawej',
    duplicates: 'klucz nieunikalny',
  },
  identical: 'Wyniki są identyczne.',
  onlyDifferences: 'Tylko różnice',
  next: 'Następna różnica',
  previous: 'Poprzednia różnica',
  export: 'Eksportuj różnice…',
  noMore: 'Brak kolejnych różnic w tym kierunku.',
  legend:
    '≡ takie same · ← tylko po lewej · → tylko po prawej · ≠← / ≠→ zmienione (wartości po lewej / prawej) · ‼ klucz nieunikalny',
  duplicates: (keys, more) =>
    `Klucze występujące wielokrotnie nie zostały z niczym dopasowane: ${keys}${more ? ' …' : ''}`,
  changedColumns: (list) => `Różnice według kolumn: ${list}`,
  cut: 'Wynik ma więcej wierszy, niż można zachować: liczby się zgadzają, brakuje części wierszy.',
  sides: (left, right) => `${left} ↔ ${right}`,
};
