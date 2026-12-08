import type { Translation } from '../../core/i18n/i18n';
import type { THEME_EDITOR_EN } from './theme-editor-texts';

function pl(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  if (a === 1) return one;
  const m10 = a % 10;
  const m100 = a % 100;
  return m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? few : many;
}

export const THEME_EDITOR_PL: Translation<typeof THEME_EDITOR_EN> = {
  title: 'Edytuj schemat',
  brightness: 'Jasność',
  dark: 'ciemny',
  light: 'jasny',
  filter: 'Filtr',
  filterPlaceholder: 'Nazwa tokenu',
  dropped: (n, names) =>
    `${pl(n, `Odrzucono ${n} wpis z pliku`, `Odrzucono ${n} wpisy z pliku`, `Odrzucono ${n} wpisów z pliku`)}: ${names}`,
  chooseColor: (token) => `${token}, wybierz kolor`,
  valueOf: (token) => `${token}, wartość`,
  resetToken: (token) => `Przywróć ${token}`,
  resetHint: 'Przywróć wartość bazową',
  noToken: 'Żaden token nie pasuje do filtra.',
  allPairsOk: 'Wszystkie pary kontrastu spełniają WCAG AA.',
  failingPairs: (n) =>
    `⚠ ${n} ${pl(n, 'para kontrastu nie spełnia', 'pary kontrastu nie spełniają', 'par kontrastu nie spełnia')} WCAG AA.`,
  export: 'Eksportuj…',
  reallyDelete: 'Czy na pewno usunąć?',
  nameTaken: 'Taka nazwa już istnieje.',
  exportTitle: 'Eksportuj schemat kolorów',
  fileKind: 'Schemat kolorów',
  unnamed: 'Schemat',
  contrast: (ratio, against, min) => `Kontrast ${ratio}:1 względem ${against} (wymagane ${min}:1)`,
  copyOf: (name, n) => (n < 2 ? `${name} (kopia)` : `${name} (kopia ${n})`),
  nameMissing: 'Podaj nazwę.',
  nameTooLong: (max) => `Maksymalnie ${max} ${pl(max, 'znak', 'znaki', 'znaków')}.`,
  nameControl: 'Nazwa zawiera znaki sterujące.',
  imported: 'Zaimportowany schemat',
};
