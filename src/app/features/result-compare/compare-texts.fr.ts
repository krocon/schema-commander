import type { Translation } from '../../core/i18n/i18n';
import type { COMPARE_EN } from './compare-texts';

const digits = (s: string) => {
  const d = String(s).replace(/\D/g, '');
  return d ? Number(d) : 0;
};

export const COMPARE_FR: Translation<typeof COMPARE_EN> = {
  title: 'Comparer les résultats',
  left: 'Gauche',
  right: 'Droite',
  rowsOf: (rows) => `${rows} ${digits(rows) <= 1 ? 'ligne' : 'lignes'}`,
  match: 'Associer les lignes selon',
  byKey: 'colonnes clés',
  byPosition: 'leur position',
  keys: 'Clé',
  ignore: 'Ignorer',
  column: 'Colonne',
  columns: 'Colonnes',
  tolerances: 'Considérer comme égal',
  trim: 'Texte ne différant que par les espaces au début ou à la fin',
  ignoreCase: 'Texte ne différant que par la casse (majuscules/minuscules)',
  round: 'Nombres égaux après arrondi à',
  decimals: 'décimales',
  decimalsLabel: 'Décimales',
  leftColumnsOnly: (names) => `Uniquement dans le résultat de gauche, non comparé : ${names}`,
  rightColumnsOnly: (names) => `Uniquement dans le résultat de droite, non comparé : ${names}`,
  pairedByPosition:
    'Aucun nom de colonne n’apparaît dans les deux résultats : les colonnes sont associées par leur position.',
  problems: {
    same: 'Choisissez deux résultats différents.',
    noColumns: 'Les résultats n’ont aucune colonne en commun.',
    noKey: 'Choisissez au moins une colonne clé ou comparez par position.',
  },
  tooFew:
    'Un onglet a besoin de deux résultats à comparer : épinglez-en un et relancez, ou exécutez un script.',
  compare: 'Comparer',
  cancel: 'Annuler',
  close: 'Fermer',
  stop: 'Arrêter',
  progress: (percent) => `Comparaison… ${percent} %`,
  bar: 'Comparaison',
  figures: {
    same: 'identiques',
    changed: 'modifiées',
    leftOnly: 'à gauche uniquement',
    rightOnly: 'à droite uniquement',
    duplicates: 'clé non unique',
  },
  identical: 'Les résultats sont identiques.',
  onlyDifferences: 'Différences uniquement',
  next: 'Différence suivante',
  previous: 'Différence précédente',
  export: 'Exporter les différences…',
  noMore: 'Aucune autre différence dans cette direction.',
  legend:
    '≡ identique · ← gauche uniquement · → droite uniquement · ≠← / ≠→ modifié (valeurs gauche / droite) · ‼ clé non unique',
  duplicates: (keys, more) =>
    `Les clés apparaissant plusieurs fois n’ont été associées à rien : ${keys}${more ? ' …' : ''}`,
  changedColumns: (list) => `Différences par colonne : ${list}`,
  cut: 'Le résultat comporte plus de lignes qu’il ne peut en être conservé : les chiffres sont exacts, des lignes manquent.',
  sides: (left, right) => `${left} ↔ ${right}`,
};
