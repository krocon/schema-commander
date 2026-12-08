import type { McpTexts } from './mcp-texts';

export const MCP_FR: McpTexts = {
  title: 'Contrôle IA (MCP)',
  intro:
    'Un assistant IA sur cet ordinateur (Claude Code et autres) peut lire la structure de vos bases de données, exécuter des requêtes en lecture et proposer des instructions – uniquement lorsque cette option est activée et dans les limites que vous autorisez ci-dessous.',
  leaves:
    "Ce qu'un assistant lit lui est transmis, et donc à son fournisseur. N'autorisez que ce qui peut quitter cet ordinateur.",
  enabled: 'Le contrôle IA est activé',
  off: "Désactivé : aucun port n'est en écoute, aucun assistant ne peut joindre cette application.",
  running:
    'Activé. Seuls les programmes sur cet ordinateur pouvant lire vos fichiers peuvent se connecter.',
  connected: (n) =>
    n === 0
      ? 'Aucun assistant connecté'
      : n === 1
        ? '1 assistant connecté'
        : `${n} assistants connectés`,
  disconnect: 'Déconnecter',
  badge: (n) => (n === 1 ? 'IA connectée' : `IA connectée (${n})`),
  badgeHint: 'Un assistant IA est connecté. Ouvrir le contrôle IA.',
  setup: "Configurer l'assistant",
  sidecar: 'Programme du serveur MCP',
  sidecarMissing:
    "Le programme est introuvable à côté de l'application. En développement : pnpm mcp:dev.",
  copyCommand: 'Copier la commande pour Claude Code',
  copyConfig: "Copier l'entrée pour un fichier de configuration",
  copied: 'Copié.',
  test: 'Tester la connexion',
  testing: 'Test en cours…',
  testOk: (server, version, tools) =>
    `Fonctionne : ${server} ${version}, ${tools} ${tools === 0 || tools === 1 ? 'outil' : 'outils'}, et l'application a répondu.`,
  testFailed: (step, code) => `Échec lors de « ${step} » : ${code}`,
  steps: {
    start: 'démarrage du programme',
    initialize: 'poignée de main',
    tools: 'liste des outils',
    app: "interrogation de l'application",
  },
  limits: 'Ce qui peut sortir',
  structureOnly: 'Structure uniquement, jamais les données',
  maxRows: 'Lignes par réponse',
  maxChars: 'Caractères par réponse',
  exclude: 'Masquer les colonnes de résultat dont le nom contient',
  excludeHint:
    'Un par ligne. Toujours masqués : password, passwd, pwd, secret, token, api_key, private_key, credential. Cela se base sur le nom de la colonne dans le résultat : une requête qui la renomme contourne ce filtre. Pour les données qui ne doivent pas sortir, autorisez « structure uniquement ».',
  access: "Ce qu'un assistant peut faire, par connexion",
  defaultAccess: 'Connexions sans protection',
  connection: 'Connexion',
  level: 'Accès',
  levels: {
    off: 'désactivé',
    schema: 'structure uniquement',
    read: 'requêtes en lecture',
    write: 'écriture sur proposition',
  },
  byDefault: (level) => `par défaut (${level})`,
  protectedHint: 'protégée : désactivé sauf indication contraire',
  log: 'Journal',
  logHint:
    "Chaque appel d'un assistant depuis le démarrage de l'application. Conservé en mémoire uniquement.",
  logEmpty: "Aucun appel pour l'instant.",
  clearLog: 'Vider le journal',
  columns: {
    time: 'Heure',
    tool: 'Outil',
    connection: 'Connexion',
    statement: 'Instruction',
    rows: 'Lignes',
    outcome: 'Résultat',
  },
  ok: 'ok',
  close: 'Fermer',
  proposalTitle: 'Un assistant IA propose une instruction',
  proposalWrites: 'Cette instruction modifie les données ou la structure.',
  proposalReads: 'Cette instruction ne fait que lire.',
  proposalOn: (connection) => `Sur : ${connection}`,
  proposalReason: 'Sa justification, dans ses propres mots',
  proposalNote:
    "Lisez l'instruction elle-même : la justification est ce que dit l'assistant, pas ce que fait l'instruction. Elle s'exécute comme si vous l'aviez saisie, avec les protections de la connexion.",
  proposalDangerous:
    'Cette instruction détruit des données ou accorde des droits (DROP, TRUNCATE, GRANT…).',
  proposalLines: (n) => `${n} ${n === 0 || n === 1 ? 'ligne' : 'lignes'} – lisez jusqu'au bout.`,
  proposalExpired: "L'assistant n'attend plus cette proposition : elle n'a pas été exécutée.",
  run: 'Exécuter',
  toTab: 'Ouvrir seulement dans un onglet',
  decline: 'Refuser',
  unknownConnection: "cette connexion n'est plus connue",
};
