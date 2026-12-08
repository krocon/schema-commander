import type { Translation } from '../../core/i18n/i18n';
import type { RELATION_EN } from './relation-texts';

function isSingular(n: string): boolean {
  const num = Number(String(n).replace(/[\s,.\u00a0\u202f]/g, ''));
  return num === 0 || num === 1;
}

export const RELATION_FR: Translation<typeof RELATION_EN> = {
  onlyTables:
    "Les relations peuvent être suivies dans une table ouverte depuis l'arborescence du schéma (« Ouvrir les données »).",
  noCatalog: 'Impossible de lire les clés étrangères de la table.',
  noRow: "Sélectionnez d'abord une cellule.",
  noKeys: (table) => `${table} n'a aucune clé étrangère.`,
  noIncoming: (table) => `Aucune table ne pointe vers ${table}.`,
  nullKey: 'La clé vaut NULL ici : elle ne pointe vers rien.',
  longKey: 'La clé est un texte très long : impossible de la suivre depuis ici.',
  cut: (n) =>
    n === 1
      ? 'Trop de lignes sélectionnées : seule la première clé distincte est suivie.'
      : `Trop de lignes sélectionnées : seules les ${n} premières clés distinctes sont suivies.`,
  path: 'Chemin',
  back: 'Retour',
  forward: 'Suivant',
  keyFilter: (columns, n) => `${columns} : ${n} ${n === 0 || n === 1 ? 'clé' : 'clés'}`,
  dropKeys: 'Afficher toute la table',
  forwardTitle: (table) => `${table} pointe vers`,
  backwardTitle: (table) => `${table} est référencée par`,
  listLabel: 'Relations',
  own: 'personnelle',
  nothingThere: 'NULL',
  count: 'Compter',
  countAll: 'Tout compter',
  counting: '…',
  countFailed: '?',
  rows: (n) => `${n} ${isSingular(n) ? 'ligne' : 'lignes'}`,
  openHere: 'Ouvrir',
  openTab: 'Ouvrir dans un nouvel onglet',
  close: 'Fermer',
  peekTitle: (table) => `${table}`,
  peekNone: 'Aucune ligne ne possède cette clé.',
  peekMore: (n) =>
    n === 1 ? 'La première ligne est affichée.' : `Les ${n} premières lignes sont affichées.`,
  rowN: (n) => `Ligne ${n}`,
  nullValue: 'NULL',
  column: 'Colonne',
  value: 'Valeur',
  defineTitle: (table) => `Relations de ${table}`,
  defineIntro:
    'Lorsque la base de données ne définit pas de clé étrangère, indiquez ici vers quoi pointe une colonne. Conservé pour cette connexion.',
  fromColumn: 'Colonne',
  toSchema: 'Schéma',
  toTable: 'Table',
  toColumn: 'Colonne cible',
  offers: 'Déduit du nom',
  add: 'Ajouter',
  missing: 'Une table et une colonne sont nécessaires.',
  yours: 'Vos relations pour cette table',
  noneYet: "Aucune pour l'instant.",
  remove: (text) => `Supprimer ${text}`,
};
