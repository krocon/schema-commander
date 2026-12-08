import type { Translation } from '../../core/i18n/i18n';
import type { DIAGRAM_EN } from './diagram-texts';

const n = (count: number, one: string, many: string) =>
  count === 0 || count === 1
    ? `${count.toLocaleString('fr')} ${one}`
    : `${count.toLocaleString('fr')} ${many}`;

export const DIAGRAM_FR: Translation<typeof DIAGRAM_EN> = {
  title: (schema) => `Diagramme de ${schema}`,
  titleTable: (table) => `Diagramme autour de ${table}`,
  loading: 'Lecture du schéma…',
  failed: (why) => `Impossible de lire le schéma : ${why}`,
  empty: 'Ce schéma ne contient aucune table.',
  search: 'Rechercher une table',
  detail: 'Afficher',
  detailNames: 'noms uniquement',
  detailKeys: 'clés',
  detailAll: 'toutes les colonnes',
  depth: 'Voisins jusqu’à',
  depthN: (depth) => (depth === 0 || depth === 1 ? `à ${depth} clé` : `à ${depth} clés`),
  zoomIn: 'Zoomer',
  zoomOut: 'Dézoomer',
  fit: 'Tout afficher',
  arrange: 'Réorganiser',
  tables: 'Tables',
  relations: 'Relations',
  noRelations: 'Aucune relation dans ce diagramme.',
  openData: 'Ouvrir les données',
  details: 'Détails',
  remove: 'Retirer du diagramme',
  add: 'Ajouter une table',
  addChoose: '– choisir –',
  addNeighbours: 'Ajouter ses voisins',
  saveSvg: 'Enregistrer en SVG…',
  copyMermaid: 'Copier en Mermaid',
  copyDbml: 'Copier en DBML',
  copied: 'Copié.',
  saved: (file) => `Enregistré sous ${file}.`,
  saveFailed: 'Impossible d’écrire le fichier.',
  close: 'Fermer',
  drawing: (tables, relations) =>
    `${n(tables, 'table', 'tables')}, ${n(relations, 'relation', 'relations')}`,
  drawingLabel: (tables, relations) =>
    `Diagramme avec ${n(tables, 'table', 'tables')} et ${n(relations, 'relation', 'relations')} ; la liste à côté contient les mêmes`,
  limited: (shown, all) =>
    `Le schéma compte ${n(all, 'table', 'tables')} ; les ${shown} ayant le plus de relations sont affichées. Ajoutez-en d’autres depuis la liste.`,
  cut: 'Le schéma contient plus de tables qu’un diagramme ne peut en lire.',
  outside: (count) =>
    count === 0 || count === 1
      ? `${count} relation sort de ce schéma et n’est pas tracée.`
      : `${count} relations sortent de ce schéma et ne sont pas tracées.`,
  pointsTo: (columns, table, refColumns) => `${columns} → ${table} (${refColumns})`,
  pointedFrom: (table, columns, refColumns) => `${table} (${columns}) → ${refColumns}`,
  one: 'exactement une',
  zeroOrOne: 'au plus une',
  many: 'plusieurs',
  virtual: 'définie ici, pas dans la base de données',
};
