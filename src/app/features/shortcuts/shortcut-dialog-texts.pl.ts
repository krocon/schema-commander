import type { Translation } from '../../core/i18n/i18n';
import type { SHORTCUT_DIALOG_EN } from './shortcut-dialog-texts';

const pl = (n: number, one: string, few: string, many: string) => {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (abs === 1) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
};

export const SHORTCUT_DIALOG_PL: Translation<typeof SHORTCUT_DIALOG_EN> = {
  title: 'Skróty klawiszowe',
  searchActions: 'Szukaj akcji',
  searchPlaceholder: 'Szukaj: nazwa, identyfikator lub skrót',
  resetAll: 'Przywróć wszystkie',
  edit: 'Edytuj',
  confirmResetAll: (n) =>
    `Odrzucić ${pl(
      n,
      '1 własne przypisanie i przywrócić wartość domyślną',
      `${n} własne przypisania i przywrócić wartości domyślne`,
      `${n} własnych przypisań i przywrócić wartości domyślne`,
    )}?`,
  takenBy: (shortcut, action) => `Skrót ${shortcut} jest już używany przez „${action}”.`,
  replace: 'Zastąp',
  reserved: (shortcut, reason) => `Skrót ${shortcut} jest zarezerwowany: ${reason}.`,
  pressKeys: 'Naciśnij klawisze… (Esc anuluje)',
  removeKey: (key) => `Usuń ${key}`,
  record: 'Nagraj',
  rebind: (action) => `Zmień skrót: ${action}`,
  another: 'Kolejny skrót',
  anotherFor: (action) => `Kolejny skrót: ${action}`,
  resetFor: (action) => `Przywróć domyślny: ${action}`,
  noAction: 'Żadna akcja nie pasuje.',
  note:
    'Wyszarzone: obecnie bez efektu w tym miejscu. Podczas nagrywania skróty paska menu również ' +
    'są wyłączone. Klawisze w oknach dialogowych, menu i edytorze (szukaj, kopiuj…) są stałe.',
};
