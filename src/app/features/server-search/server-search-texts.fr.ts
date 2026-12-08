import type { Translation } from '../../core/i18n/i18n';
import type { SERVER_SEARCH_EN } from './server-search-texts';

const n = (count: number, one: string, many: string) =>
  count <= 1 ? `${count} ${one}` : `${count.toLocaleString('fr')} ${many}`;

const digits = (s: string) => {
  const d = String(s).replace(/\D/g, '');
  return d ? Number(d) : 0;
};

export const SERVER_SEARCH_FR: Translation<typeof SERVER_SEARCH_EN> = {
  title: 'Rechercher sur le serveur',
  titleTable: (table) => `Rechercher dans ${table}`,
  text: 'Texte',
  mode: 'Correspondance',
  contains: 'contient',
  exact: 'est exactement',
  regex: 'expression régulière',
  caseSensitive: 'Respecter la casse',
  where: 'Rechercher dans',
  data: 'Lignes des tables',
  sources:
    'Définitions (vues, routines, déclencheurs, contraintes CHECK, valeurs par défaut, commentaires)',
  names: 'Noms des objets',
  columns: 'Colonnes',
  columnsText: 'textes',
  columnsNumbers: 'textes et nombres',
  columnsAll: 'tout sauf les données binaires',
  schemas: 'Schémas',
  allSchemas: 'aucun coché : tous',
  maxHits: 'Résultats par table',
  timeout: 'Secondes par table (0 : illimité)',
  skipOver: 'Ignorer les tables ayant plus de lignes que (0 : aucune)',
  readOnly: 'La recherche ne fait que lire – une table après l’autre.',
  guarded: 'Cette connexion est protégée : la recherche lit toutes les tables autorisées.',
  start: 'Rechercher',
  stop: 'Arrêter',
  close: 'Fermer',
  copy: 'Copier les résultats',
  copied: 'Résultats copiés.',
  preparing: 'Lecture des tables…',
  progress: (done, total, table) =>
    `Table ${done.toLocaleString('fr')} sur ${total.toLocaleString('fr')} : ${table}`,
  found: (rows, sources) =>
    `Trouvé : ${n(rows, 'ligne', 'lignes')}, ${n(sources, 'définition', 'définitions')}.`,
  stopped: 'Arrêté.',
  lost: 'La connexion a été perdue.',
  moreSources: 'Plus de définitions contiennent le texte qu’il n’en est affiché.',
  leftOut: (count) => `${n(count, 'table ignorée', 'tables ignorées')}.`,
  failed: (why) => `La recherche a échoué : ${why}`,
  rowsHeading: 'Lignes',
  sourcesHeading: 'Définitions',
  skippedHeading: 'Ignorées',
  more: 'autres lignes',
  openRows: 'Afficher les lignes',
  openRowsOf: (table, column) => `Afficher les lignes de ${table} où ${column} contient le texte`,
  openDefinition: 'Afficher la définition',
  openDefinitionOf: (name) => `Afficher la définition de ${name}`,
  line: (line) => `ligne ${line}`,
  anyColumn: '(colonne inconnue)',
  kinds: {
    view: 'Vue',
    matview: 'Vue matérialisée',
    routine: 'Routine',
    trigger: 'Déclencheur',
    check: 'Contrainte CHECK',
    default: 'Valeur par défaut',
    comment: 'Commentaire',
    table: 'Table',
    name: 'Nom',
  },
  skipLarge: (rows) => `environ ${rows} ${digits(rows) <= 1 ? 'ligne' : 'lignes'}`,
  skipNoColumns: 'aucune colonne du type recherché',
  skipTimeout: 'a pris trop de temps',
  nothing: 'Aucun résultat.',
  notConnected: 'Ouvrez d’abord une connexion.',
};
