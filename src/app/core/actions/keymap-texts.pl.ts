import { plural, type Translation } from '../i18n/i18n';
import type { KEYMAP_EN } from './keymap-texts';

function notices(n: number): string {
  const cat = plural(n);
  return cat === 'one' ? `${n} uwaga` : cat === 'few' ? `${n} uwagi` : `${n} uwag`;
}

export const KEYMAP_PL: Translation<typeof KEYMAP_EN> = {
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
    Space: 'Spacja',
    ContextMenu: 'Klawisz Menu',
    NumpadDecimal: 'Num,',
  },
  macQuit: 'Zakończ w menu macOS',
  macHide: 'Ukryj w menu macOS',
  macHideOthers: 'Ukryj pozostałe w menu macOS',
  macMinimize: 'Minimalizuj w menu macOS',
  macFullScreen: 'Pełny ekran w menu macOS',
  macAppSwitch: 'przełącznik aplikacji macOS',
  macSpotlight: 'Spotlight w macOS',
  closeWindow: 'zamyka okno',
  appSwitch: 'przełącznik aplikacji',
  textEditing: 'edycja w polach tekstowych i w edytorze',
  ownBindings: 'własne skróty',
  defaults: 'domyślne',
  notAList: (action, where) => `„${action}” (${where}): nie jest listą skrótów, pominięto.`,
  invalidShortcut: (raw, action, where) =>
    `„${raw}” nie jest prawidłowym skrótem (${action}, ${where}).`,
  reserved: (shortcut, action, why) => `${shortcut} dla „${action}” jest zarezerwowany: ${why}.`,
  unknownInDefaults: (id) => `Nieznana akcja „${id}” w ustawieniach domyślnych.`,
  unknownInOwn: (id) => `Nieznana akcja „${id}” we własnych skrótach, pominięto.`,
  conflict: (shortcut, owner, loser) => `${shortcut} należy do „${owner}”, „${loser}” go traci.`,
  hidesChord: (first, chord) => `Samo ${first} zasłania sekwencję ${chord}.`,
  startNotice: (n) => `Skróty klawiszowe: ${notices(n)}, zob. „Edytuj skróty klawiszowe”.`,
};
