import type { Translation } from '../i18n/i18n';
import type { KEYMAP_EN } from './keymap-texts';

export const KEYMAP_FR: Translation<typeof KEYMAP_EN> = {
  mods: { ctrl: 'Ctrl', alt: 'Alt', shift: 'Maj' },
  keys: {
    Enter: 'Entrée',
    Backspace: 'Retour arrière',
    Delete: 'Suppr',
    Insert: 'Inser',
    Escape: 'Échap',
    Tab: 'Tab',
    Home: 'Début',
    End: 'Fin',
    PageUp: 'Pg. préc.',
    PageDown: 'Pg. suiv.',
    Space: 'Espace',
    ContextMenu: 'Touche Menu',
    NumpadDecimal: 'Pav. ,',
  },
  macQuit: 'Quitter dans le menu macOS',
  macHide: 'Masquer dans le menu macOS',
  macHideOthers: 'Masquer les autres dans le menu macOS',
  macMinimize: 'Réduire dans le menu macOS',
  macFullScreen: 'Plein écran dans le menu macOS',
  macAppSwitch: 'le sélecteur d’applications de macOS',
  macSpotlight: 'Spotlight de macOS',
  closeWindow: 'ferme la fenêtre',
  appSwitch: 'le sélecteur d’applications',
  textEditing: 'l’édition dans les champs texte et l’éditeur',
  ownBindings: 'raccourcis personnels',
  defaults: 'valeurs par défaut',
  notAList: (action, where) => `« ${action} » (${where}) : pas une liste de raccourcis, ignoré.`,
  invalidShortcut: (raw, action, where) =>
    `« ${raw} » n’est pas un raccourci valide (${action}, ${where}).`,
  reserved: (shortcut, action, why) => `${shortcut} pour « ${action} » est réservé : ${why}.`,
  unknownInDefaults: (id) => `Action inconnue « ${id} » dans les valeurs par défaut.`,
  unknownInOwn: (id) => `Action inconnue « ${id} » dans vos raccourcis personnels, ignorée.`,
  conflict: (shortcut, owner, loser) =>
    `${shortcut} appartient à « ${owner} », « ${loser} » le perd.`,
  hidesChord: (first, chord) => `${first} seul masque la séquence ${chord}.`,
  startNotice: (n) =>
    `Raccourcis clavier : ${n <= 1 ? `${n} remarque` : `${n} remarques`}, voir « Modifier les raccourcis clavier ».`,
};
