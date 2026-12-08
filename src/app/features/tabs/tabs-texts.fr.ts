import type { Translation } from '../../core/i18n/i18n';
import type { TABS_EN } from './tabs-texts';

export const TABS_FR: Translation<typeof TABS_EN> = {
  errorCode: 'Code',
  errorDetail: 'Détail',
  errorHint: 'Indice',
  errorContext: 'Contexte',
  errorObject: 'Objet',
  errorGoTo: 'Aller à l’emplacement',
  errorCopy: 'Copier le message',
  errorShowTable: (table) => `Détails de ${table}`,
  editorLabel: (title) => `Éditeur SQL : ${title}`,
  loadingText: 'Chargement du texte…',
  resultWidth: 'Largeur de la zone de résultat',
  resultHeight: 'Hauteur de la zone de résultat',
  result: 'Résultat',
  results: 'Résultats',
  messages: 'Messages',
  compareTitle: (left, right) => `${left} ↔ ${right}`,
  pinResult: 'Épingler : conserver ce résultat lors de la prochaine exécution',
  unpinResult: 'Détacher : ce résultat disparaîtra à la prochaine exécution',
  closeResult: 'Fermer ce résultat',
  renameResult: 'Nom du résultat',
  renameHint: 'Double-clic ou F2 pour renommer',
  pinnedMark: 'épinglé',
  compareMark: 'comparaison',
  keptUsage: (results, size) =>
    results === 0 || results === 1
      ? `${results} résultat conservé · ${size}`
      : `${results} résultats conservés · ${size}`,
  releaseKept: 'Fermer les résultats conservés',
  releaseKeptHint: 'Ferme tous les résultats conservés de cet onglet et libère leur mémoire',
  noMessages: 'Aucun message pour l’instant.',
  runningNow: 'Exécution…',
  cancelledNow: 'Annulé.',
  noResult: 'Aucun résultat pour l’instant.',

  rows: (n, rows) => (n === 0 || n === 1 ? `${rows} ligne` : `${rows} lignes`),
  rowsChanged: (n, rows) =>
    n === 0 || n === 1 ? `${rows} ligne modifiée` : `${rows} lignes modifiées`,
  truncated: ' (tronqué)',
  error: 'Erreur',
  cancelled: 'Annulé',
  notRun: 'Non exécuté',
  ready: 'Prêt',
  resultNotKept: (rows, kept) =>
    `Ce résultat (${rows === 0 || rows === 1 ? `${rows} ligne` : `${rows} lignes`}) n’a pas été conservé : une exécution conserve ${kept === 1 ? 'le premier résultat' : `les ${kept} premiers résultats`}. Exécutez l’instruction seule pour le voir.`,
  position: (at, total) => ` (${at} sur ${total})`,
  rowsRead: (rows) => ` · ${rows} lignes lues`,
  statements: (n) => (n === 0 || n === 1 ? `${n} instruction` : `${n} instructions`),
  executed: (n) => (n === 0 || n === 1 ? `${n} exécutée` : `${n} exécutées`),
  withError: (n) => `${n} en erreur`,
  someCancelled: (n) => (n === 0 || n === 1 ? `${n} annulée` : `${n} annulées`),
  someNotRun: (n) => (n === 0 || n === 1 ? `${n} non exécutée` : `${n} non exécutées`),

  txUnknown: 'Transaction : état inconnu (le serveur n’a pas répondu)',
  txFailed: (lasted) =>
    `Transaction en échec – seul un rollback est possible (ouverte depuis ${lasted})`,
  txOpen: (lasted, statements, holdsLocks) =>
    `Transaction ouverte depuis ${lasted} · ${statements === 0 || statements === 1 ? `${statements} instruction` : `${statements} instructions`}${holdsLocks ? ' – détient des verrous' : ''}`,
  closeQuestion: (what, tabs) =>
    `${what} comporte ${tabs === 1 ? 'une transaction ouverte' : `${tabs} onglets avec une transaction ouverte`}. Ce qui n’est pas validé sera perdu.`,
  theTab: (title) => `L’onglet « ${title} »`,
  openTransaction: 'Transaction ouverte',
  commit: 'Commit',
  rollback: 'Rollback',
  txNotEnded: (problem) => `Impossible de terminer la transaction : ${problem}`,
  txBlocksSwitch:
    'Cet onglet a une transaction ouverte : effectuez un commit ou un rollback d’abord, puis changez de connexion.',
  connectionLostInTx:
    'La connexion a été perdue au milieu d’une transaction. Ce qui n’était pas validé a été annulé ou son état est inconnu – veuillez vérifier.',
  txCommitted: 'Transaction validée',
  txRolledBack: 'Transaction annulée',

  untitled: 'Requête',
  utf8WithBom: 'UTF-8 avec BOM',
  allFiles: 'Tous les fichiers',
  openSqlFile: 'Ouvrir un fichier SQL',
  saveSqlFile: 'Enregistrer le fichier SQL',
  savedAsUtf8: (file) =>
    `${file} a été enregistré en UTF-8 : l’encodage précédent ne peut pas représenter tous les caractères du texte.`,
};
