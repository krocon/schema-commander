import type { Translation } from './core/i18n/i18n';
import type { APP_EN } from './app-texts';

export const APP_FR: Translation<typeof APP_EN> = {
  noStar:
    'Aucun * à développer à la position du curseur, ou les colonnes de ses tables ne sont pas connues (la connexion est-elle ouverte ?).',
  toolbar: 'Barre d’outils',
  toggleSidebar: 'Afficher ou masquer la barre latérale',
  runHint: 'Exécuter la sélection ou l’instruction sous le curseur',
  run: 'Exécuter',
  runScriptHint: 'Exécuter tout le script',
  script: 'Script',
  cancelHint: 'Annuler l’instruction en cours',
  manualCommitHint:
    'Validation manuelle : les modifications restent ouvertes jusqu’à leur validation',
  autoCommitHint: 'Validation automatique : chaque instruction prend effet immédiatement',
  txManual: 'Tx : manuel',
  txAuto: 'Tx : auto',
  commitHint: 'Valider la transaction',
  commit: 'Valider',
  rollbackHint: 'Annuler la transaction',
  rollback: 'Rollback',
  notConnected: 'non connecté',
  tlsUncheckedHint: 'Le certificat du serveur n’est pas vérifié',
  tlsUnchecked: 'TLS non vérifié',
  palette: 'Palette de commandes',
  colorScheme: 'Choisir un thème de couleurs',
  sidebar: 'Barre latérale',
  sidebarView: 'Vue de la barre latérale',
  databaseHint: 'Connexions et schéma',
  database: 'Base de données',
  historyHint: 'Instructions récemment exécutées',
  history: 'Historique',
  savedHint: 'Requêtes enregistrées',
  saved: 'Enregistrées',
  sidebarWidth: 'Largeur de la barre latérale',
  revealExport: 'Afficher dans le gestionnaire de fichiers',
  dismissExport: 'Fermer le message d’exportation',
  caret: (line, column) => `Ligne ${line}, colonne ${column}`,
  copyAs: 'Copier comme',
  dropHint: 'Déposer un fichier SQL ici',
  hostKeyTitle: 'Serveur SSH inconnu',
  hostKeyMessage: (host, keyType, fingerprint) =>
    `${host} présente la clé ${keyType} ${fingerprint}. L’empreinte correspond-elle à celle du serveur ? Ne lui faites confiance que dans ce cas – elle sera mémorisée et vérifiée par la suite.`,
  trust: 'Faire confiance',
  txStillOpen:
    'La transaction est encore ouverte : validez ou annulez d’abord, puis revenez à la validation automatique.',
  noTransactions:
    'Cette base de données ne prend pas en charge les transactions : chaque instruction est conservée dès son exécution.',
  historyConnectionOn: 'L’historique enregistre de nouveau les instructions de cette connexion.',
  historyConnectionOff: 'L’historique n’enregistre plus les instructions de cette connexion.',
  historyOn: 'L’historique est activé.',
  historyOff: 'L’historique est désactivé.',
  confirmDangerousOn:
    'Les instructions destructives demandent de nouveau une confirmation partout.',
  confirmDangerousOff:
    'Les instructions destructives ne demandent plus de confirmation sur les connexions non protégées. Les connexions protégées continuent d’en demander.',
  zen: (zenHint, paletteHint) =>
    `Mode Zen : uniquement les requêtes.${zenHint} le quitte, la palette de commandes${paletteHint} reste disponible.`,
  commitFailed: (problem) => `Échec de la validation : ${problem}`,
  rollbackFailed: (problem) => `Échec de l’annulation : ${problem}`,
  theWindow: 'La fenêtre',
  editorNotEmpty:
    'L’éditeur n’est pas vide : l’historique ne remplace pas le texte que vous avez écrit. Ouvrez l’historique pour insérer une instruction.',
};
