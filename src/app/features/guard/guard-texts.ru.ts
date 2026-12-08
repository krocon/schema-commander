import type { Translation } from '../../core/i18n/i18n';
import type { GUARD_EN } from './guard-texts';

function ru(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  const mod10 = a % 10;
  const mod100 = a % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

export const GUARD_RU: Translation<typeof GUARD_EN> = {
  classes: {
    read: 'читает',
    write: 'изменяет данные',
    ddl: 'изменяет схему',
    dangerous: 'уничтожает данные или выдаёт права',
  },
  protections: {
    free: 'свободно',
    ask: 'спрашивать',
    readonly: 'только чтение',
  },
  titleDangerous: (n) =>
    n === 1
      ? 'Эта инструкция уничтожает данные или меняет права'
      : ru(
          n,
          `${n} инструкция уничтожает данные или меняет права`,
          `${n} инструкции уничтожают данные или меняют права`,
          `${n} инструкций уничтожают данные или меняют права`,
        ),
  titleChanging: (n) =>
    n === 1
      ? 'Эта инструкция изменяет базу данных'
      : ru(
          n,
          `${n} инструкция изменяет базу данных`,
          `${n} инструкции изменяют базу данных`,
          `${n} инструкций изменяют базу данных`,
        ),
  badgeReadonly: 'только чтение',
  badgeProtected: 'защищено',
  others: (total) =>
    `В этом запуске ${total} ${ru(total, 'инструкция', 'инструкции', 'инструкций')}; остальные выполнятся без подтверждения.`,
  typeName: 'Для подтверждения введите имя подключения:',
  run: 'Выполнить',
};
