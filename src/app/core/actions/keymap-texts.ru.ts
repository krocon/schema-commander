import { plural, type Translation } from '../i18n/i18n';
import type { KEYMAP_EN } from './keymap-texts';

function notices(n: number): string {
  const cat = plural(n);
  return cat === 'one' ? `${n} замечание` : cat === 'few' ? `${n} замечания` : `${n} замечаний`;
}

export const KEYMAP_RU: Translation<typeof KEYMAP_EN> = {
  mods: { ctrl: 'Ctrl', alt: 'Alt', shift: 'Shift' },
  keys: {
    Enter: 'Enter',
    Backspace: 'Backspace',
    Delete: 'Del',
    Insert: 'Ins',
    Escape: 'Esc',
    Tab: 'Tab',
    Home: 'Home',
    End: 'End',
    PageUp: 'PgUp',
    PageDown: 'PgDn',
    Space: 'Пробел',
    ContextMenu: 'Клавиша Меню',
    NumpadDecimal: 'Num,',
  },
  macQuit: '«Завершить» в меню macOS',
  macHide: '«Скрыть» в меню macOS',
  macHideOthers: '«Скрыть остальные» в меню macOS',
  macMinimize: '«Свернуть» в меню macOS',
  macFullScreen: '«Полноэкранный режим» в меню macOS',
  macAppSwitch: 'переключатель приложений macOS',
  macSpotlight: 'Spotlight в macOS',
  closeWindow: 'закрывает окно',
  appSwitch: 'переключатель приложений',
  textEditing: 'редактирование в текстовых полях и в редакторе',
  ownBindings: 'пользовательские назначения',
  defaults: 'значения по умолчанию',
  notAList: (action, where) => `«${action}» (${where}): не является списком сочетаний, пропущено.`,
  invalidShortcut: (raw, action, where) =>
    `«${raw}» не является допустимым сочетанием (${action}, ${where}).`,
  reserved: (shortcut, action, why) => `${shortcut} для «${action}» зарезервировано: ${why}.`,
  unknownInDefaults: (id) => `Неизвестное действие «${id}» в значениях по умолчанию.`,
  unknownInOwn: (id) => `Неизвестное действие «${id}» в ваших назначениях, пропущено.`,
  conflict: (shortcut, owner, loser) =>
    `${shortcut} принадлежит «${owner}», «${loser}» теряет его.`,
  hidesChord: (first, chord) => `${first} само по себе перекрывает аккорд ${chord}.`,
  startNotice: (n) => `Сочетания клавиш: ${notices(n)}, см. «Редактировать сочетания клавиш».`,
};
