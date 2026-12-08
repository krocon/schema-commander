import type { BackupTexts } from './backup-texts';

export const BACKUP_FR: BackupTexts = {
  backupTitle: (connection) => `Sauvegarder ${connection}`,
  restoreTitle: (connection) => `Restaurer dans ${connection}`,
  checking: 'Recherche des outils de la base de données…',
  tool: 'Outil',
  found: (version) => `trouvé : ${version}`,
  notFound: (name) => `${name} n’est pas installé sur cette machine.`,
  whereToGet: {
    postgres:
      'Il est fourni avec PostgreSQL et ses outils clients (paquets « postgresql-client » ou « libpq »). Cette application ne télécharge rien.',
    mysql:
      'Il est fourni avec MySQL ou MariaDB et leurs outils clients (paquets « mysql-client » ou « mariadb-client »). Cette application ne télécharge rien.',
  },
  path: (name) => `Chemin complet vers ${name}`,
  pathHint: 'Laissez vide pour rechercher aux emplacements habituels.',
  checkAgain: 'Rechercher de nouveau',
  older: (tool, server) =>
    `L’outil est en version ${tool}, le serveur en ${server} : un outil plus ancien risque de ne pas tout exporter du serveur.`,
  noTool: {
    sqlserver:
      'SQL Server n’a pas d’outil lancé par cette application : l’export simple ci-dessous écrit les tables et lignes en SQL.',
    sqlite:
      'Une base de données SQLite est un seul fichier : il est copié de manière cohérente même pendant son utilisation.',
  },
  scope: 'Contenu à sauvegarder',
  wholeDatabase: 'Toute la base de données',
  onlySchemas: (names) => `Uniquement le schéma ${names}`,
  onlyTables: (names) => `Uniquement la table ${names}`,
  content: 'Contenu',
  contents: {
    all: 'Structure et lignes',
    structure: 'Structure uniquement',
    data: 'Lignes uniquement',
  },
  format: 'Format',
  formats: {
    sql: 'SQL (texte)',
    custom: 'Archive pg_dump (compressée)',
    directory: 'Dossier pg_dump',
  },
  gzip: 'Compresser (.gz)',
  noOwner: 'Sans propriétaires ni droits',
  inserts: 'Instructions INSERT au lieu de COPY (plus lent, plus portable)',
  start: 'Sauvegarder…',
  saveTitle: 'Enregistrer la sauvegarde sous',
  simple: 'Export simple',
  simpleHint:
    'Écrit par cette application, sans les outils de la base de données : les tables d’un schéma en instructions CREATE et INSERT. Non inclus : droits, séquences, colonnes identity, commentaires, routines.',
  simpleSchema: 'Schéma',
  simpleData: 'Avec les lignes',
  simpleStart: 'Export simple…',
  sqliteCopy: 'Copier le fichier de base de données…',
  copied: (size) => `Copié : ${size}.`,
  file: 'Fichier',
  chooseFile: 'Choisir un fichier…',
  chooseFolder: 'Choisir un dossier (pg_dump)…',
  openTitle: 'Sauvegarde à restaurer',
  kinds: {
    sql: 'SQL (texte)',
    sqlGzip: 'SQL (texte), compressé',
    pgCustom: 'archive pg_dump',
    pgDirectory: 'dossier pg_dump',
  },
  notForThis:
    'Ce fichier n’est pas une sauvegarde que cette base de données peut restaurer avec ses outils.',
  options: 'Options',
  clean: 'Supprimer ce que contient la sauvegarde avant de le créer',
  singleTransaction: 'Dans une seule transaction : tout ou rien',
  stopOnError: 'Arrêter à la première erreur',
  writesInto: (database, connection) =>
    `Cela écrit dans la base de données « ${database} » de ${connection} : tout ce que contient le fichier est exécuté.`,
  trustFile:
    'Ne restaurez que des fichiers de confiance : une sauvegarde texte peut contenir des commandes de l’outil qui lancent des programmes sur cette machine.',
  readOnly: 'Cette connexion est en lecture seule : rien n’y est restauré.',
  typeName: (name) => `Saisissez le nom de la connexion pour continuer : ${name}`,
  typedName: 'Nom de la connexion',
  understood: 'Je sais que cela modifie la base de données.',
  restore: 'Restaurer',
  output: 'Sortie de l’outil',
  running: 'En cours…',
  cancel: 'Annuler',
  stop: 'Arrêter',
  close: 'Fermer',
  done: (size) => `Terminé : ${size}.`,
  doneWarnings: 'Terminé – avec des erreurs ignorées par l’outil : consultez sa sortie.',
  stopped: 'Arrêté : rien n’a été laissé sur place.',
  failed: 'Échec :',
};
