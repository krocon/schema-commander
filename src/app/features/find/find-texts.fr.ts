import type { Translation } from '../../core/i18n/i18n';
import type { FIND_EN } from './find-texts';

function isSingular(n: string): boolean {
  const num = Number(String(n).replace(/[\s,.\u00a0\u202f]/g, ''));
  return num === 0 || num === 1;
}

export const FIND_FR: Translation<typeof FIND_EN> = {
  bar: 'Rechercher dans le résultat',
  field: 'Rechercher',
  placeholder: 'Rechercher dans le résultat',
  caseSensitive: 'Respecter la casse',
  wholeWord: 'Mot entier',
  regex: 'Expression régulière',
  inColumn: 'Rechercher dans',
  allColumns: 'Toutes les colonnes',
  previous: 'Résultat précédent',
  next: 'Résultat suivant',
  close: 'Fermer la recherche',
  none: 'Aucun résultat',
  hits: (n) => `${n} ${isSingular(n) ? 'résultat' : 'résultats'}`,
  hitOf: (at, n) => `${at} sur ${n}`,
  counting: (n) => `${n} ${isSingular(n) ? 'résultat' : 'résultats'} jusqu'ici…`,
  manyHits: (kept) =>
    isSingular(kept)
      ? 'Seul le premier résultat est marqué et accessible.'
      : `Seuls les ${kept} premiers résultats sont marqués et accessibles.`,
  badPattern: (why) => `Expression régulière invalide : ${why}`,
  row: 'Ligne',
  goToRow: 'Aller à la ligne',
  go: 'Aller',
  noOther: 'Aucune autre valeur plus bas dans cette colonne.',
  noNull: 'Aucun NULL plus bas dans cette colonne.',
  noCursor: "Sélectionnez d'abord une cellule.",
  noResult: "Il n'y a aucun résultat dans lequel rechercher.",
  columns: 'Colonnes',
  columnsTitle: 'Colonnes du résultat',
  columnFilter: 'Filtrer les colonnes',
  columnList: 'Colonnes',
  shown: 'Visible',
  pinned: 'Épinglée',
  showColumn: (name) => `Afficher ${name}`,
  pinColumn: (name) => `Épingler ${name} à gauche`,
  moveUp: (name) => `Déplacer ${name} vers l'avant`,
  moveDown: (name) => `Déplacer ${name} vers l'arrière`,
  jump: 'Aller à la colonne',
  showAll: 'Tout afficher',
  fit: 'Ajuster toutes les largeurs',
  reset: 'Réinitialiser',
  done: 'Fermer',
  hint: 'Entrée va à la colonne ; Alt+↑/↓ la déplace.',
  noColumns: 'Aucune colonne ne correspond.',
  columnCount: (shown, all) =>
    `${shown} sur ${all} ${shown === 0 || shown === 1 ? 'affichée' : 'affichées'}`,
};
