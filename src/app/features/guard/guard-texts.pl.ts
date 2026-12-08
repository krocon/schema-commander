import type { Translation } from '../../core/i18n/i18n';
import type { GUARD_EN } from './guard-texts';

function pl(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  if (a === 1) return one;
  const mod10 = a % 10;
  const mod100 = a % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

export const GUARD_PL: Translation<typeof GUARD_EN> = {
  classes: {
    read: 'odczytuje',
    write: 'zmienia dane',
    ddl: 'zmienia schemat',
    dangerous: 'niszczy dane lub nadaje uprawnienia',
  },
  protections: {
    free: 'swobodny',
    ask: 'pytaj',
    readonly: 'tylko do odczytu',
  },
  titleDangerous: (n) =>
    pl(
      n,
      'Ta instrukcja niszczy dane lub zmienia uprawnienia',
      `${n} instrukcje niszczą dane lub zmieniają uprawnienia`,
      `${n} instrukcji niszczy dane lub zmienia uprawnienia`,
    ),
  titleChanging: (n) =>
    pl(
      n,
      'Ta instrukcja zmienia bazę danych',
      `${n} instrukcje zmieniają bazę danych`,
      `${n} instrukcji zmienia bazę danych`,
    ),
  badgeReadonly: 'tylko do odczytu',
  badgeProtected: 'chronione',
  others: (total) =>
    `Uruchomienie obejmuje ${total} ${pl(total, 'instrukcję', 'instrukcje', 'instrukcji')}; pozostałe wykonają się bez pytania.`,
  typeName: 'Aby potwierdzić, wpisz nazwę połączenia:',
  run: 'Uruchom',
};
