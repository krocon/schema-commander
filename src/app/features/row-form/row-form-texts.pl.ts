import type { Translation } from '../../core/i18n/i18n';
import type { ROW_FORM_EN } from './row-form-texts';

const pl = (n: number, one: string, few: string, many: string) => {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (abs === 1) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
};

export const ROW_FORM_PL: Translation<typeof ROW_FORM_EN> = {
  title: 'Wiersz jako formularz',
  width: 'Szerokość formularza wiersza',
  noRow: 'Ustaw kursor na wierszu wyniku.',
  rowOf: (row, rows) => `Wiersz ${row.toLocaleString('pl')} z ${rows.toLocaleString('pl')}`,
  comparing: (count) => `${count} ${pl(count, 'wiersz', 'wiersze', 'wierszy')} obok siebie`,
  first: 'Pierwszy wiersz',
  previous: 'Poprzedni wiersz',
  next: 'Następny wiersz',
  last: 'Ostatni wiersz',
  goTo: 'Przejdź do wiersza',
  filter: 'Znajdź kolumnę',
  nonNull: 'Tylko z wartością',
  changed: 'Tylko zmienione',
  compare: 'Zaznaczone wiersze obok siebie',
  column: 'Kolumna',
  type: 'Typ',
  value: 'Wartość',
  rowN: (row) => `Wiersz ${row.toLocaleString('pl')}`,
  more: 'więcej',
  moreOf: (name) => `Pokaż całą zawartość ${name} w panelu wartości`,
  edit: 'Edytuj',
  editOf: (name) => `Edytuj ${name}`,
  copyField: 'Kopiuj',
  copyFieldOf: (name) => `Kopiuj wartość ${name}`,
  copyList: 'Kopiuj jako „nazwa: wartość”',
  copyJson: 'Kopiuj jako JSON',
  copied: 'Skopiowano.',
  shown: (shown, all) => `${shown} z ${all} ${all === 1 ? 'kolumny' : 'kolumn'}`,
  failed: (why) => `Nie udało się odczytać wiersza: ${why}`,
};
