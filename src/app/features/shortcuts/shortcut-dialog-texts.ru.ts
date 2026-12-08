import type { Translation } from '../../core/i18n/i18n';
import type { SHORTCUT_DIALOG_EN } from './shortcut-dialog-texts';

const ru = (n: number, one: string, few: string, many: string) => {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
};

export const SHORTCUT_DIALOG_RU: Translation<typeof SHORTCUT_DIALOG_EN> = {
  title: 'Сочетания клавиш',
  searchActions: 'Поиск действий',
  searchPlaceholder: 'Поиск: название, id или сочетание',
  resetAll: 'Сбросить все',
  edit: 'Изменить',
  confirmResetAll: (n) =>
    `Сбросить ${n} ${ru(n, 'собственное сочетание', 'собственных сочетания', 'собственных сочетаний')} и вернуть ${n === 1 ? 'значение' : 'значения'} по умолчанию?`,
  takenBy: (shortcut, action) => `${shortcut} уже назначено действию «${action}».`,
  replace: 'Заменить',
  reserved: (shortcut, reason) => `${shortcut} зарезервировано: ${reason}.`,
  pressKeys: 'Нажмите клавиши… (Esc отменяет)',
  removeKey: (key) => `Удалить ${key}`,
  record: 'Записать',
  rebind: (action) => `Переназначить: ${action}`,
  another: 'Ещё сочетание',
  anotherFor: (action) => `Ещё сочетание: ${action}`,
  resetFor: (action) => `Сбросить: ${action}`,
  noAction: 'Подходящих действий нет.',
  note:
    'Приглушённые сейчас здесь не действуют. Во время записи сочетания строки меню также ' +
    'отключены. Клавиши в диалогах, меню и редакторе (поиск, копирование…) фиксированы.',
};
