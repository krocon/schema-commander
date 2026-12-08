import type { Translation } from '../../core/i18n/i18n';
import type { THEME_EDITOR_EN } from './theme-editor-texts';

export const THEME_EDITOR_FR: Translation<typeof THEME_EDITOR_EN> = {
  title: 'Modifier le schéma',
  brightness: 'Luminosité',
  dark: 'sombre',
  light: 'clair',
  filter: 'Filtre',
  filterPlaceholder: 'Nom d’un jeton',
  dropped: (n, names) =>
    n === 0 || n === 1
      ? `${n} entrée du fichier a été ignorée : ${names}`
      : `${n} entrées du fichier ont été ignorées : ${names}`,
  chooseColor: (token) => `${token}, choisir une couleur`,
  valueOf: (token) => `${token}, valeur`,
  resetToken: (token) => `Réinitialiser ${token}`,
  resetHint: 'Réinitialiser à la valeur de base',
  noToken: 'Aucun jeton ne correspond au filtre.',
  allPairsOk: 'Toutes les paires de contraste respectent WCAG AA.',
  failingPairs: (n) =>
    n === 0 || n === 1
      ? `⚠ ${n} paire de contraste est inférieure à WCAG AA.`
      : `⚠ ${n} paires de contraste sont inférieures à WCAG AA.`,
  export: 'Exporter…',
  reallyDelete: 'Vraiment supprimer ?',
  nameTaken: 'Ce nom existe déjà.',
  exportTitle: 'Exporter le schéma de couleurs',
  fileKind: 'Schéma de couleurs',
  unnamed: 'Schéma',
  contrast: (ratio, against, min) => `Contraste ${ratio}:1 sur ${against} (requis ${min}:1)`,
  copyOf: (name, n) => (n < 2 ? `${name} (copie)` : `${name} (copie ${n})`),
  nameMissing: 'Veuillez saisir un nom.',
  nameTooLong: (max) =>
    `Au maximum ${max === 0 || max === 1 ? `${max} caractère` : `${max} caractères`}.`,
  nameControl: 'Le nom contient des caractères de contrôle.',
  imported: 'Schéma importé',
};
