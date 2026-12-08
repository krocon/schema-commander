import type { Translation } from '../../core/i18n/i18n';
import type { IMPORT_EN } from './import-texts';

export const IMPORT_FR: Translation<typeof IMPORT_EN> = {
  title: 'Importer des connexions',
  source: 'Source',
  chooseFile: 'Choisir un fichier…',
  read: 'Lire',
  found: 'Connexions trouvées',
  nameTaken: 'Nom déjà utilisé',
  nameTakenHint: 'Ce nom est déjà pris ; la nouvelle connexion recevra un numéro',
  takePassword: 'Importer le mot de passe',
  imported: (n) => (n === 0 || n === 1 ? `${n} connexion importée.` : `${n} connexions importées.`),
  exportOwn: 'Exporter ses connexions…',
  run: 'Importer',
  chooseFileTitle: 'Choisir un fichier contenant des connexions',
  allFiles: 'Tous les fichiers',
  exportTitle: 'Exporter les connexions',
  exportFileName: 'connexions.json',
  sources: {
    pgpass: {
      label: '~/.pgpass (PostgreSQL)',
      hint: 'Les mots de passe y figurent en clair et peuvent être importés.',
    },
    'pg-service': { label: '~/.pg_service.conf (PostgreSQL)', hint: '' },
    'my-cnf': { label: '~/.my.cnf (MySQL, MariaDB)', hint: '' },
    dbeaver: {
      label: 'DBeaver (data-sources.json)',
      hint: 'DBeaver chiffre les utilisateurs et mots de passe séparément ; ils ne sont pas lus.',
    },
    datagrip: {
      label: 'DataGrip / JetBrains (dataSources.xml)',
      hint: 'Se trouve dans le dossier .idea d’un projet ; l’IDE conserve les mots de passe dans le trousseau.',
    },
    environment: {
      label: 'Variables d’environnement (PG*, MYSQL_*)',
      hint: 'Telles qu’elles étaient au démarrage de l’application.',
    },
    own: { label: 'Export de Schema Commander', hint: 'Ne contient jamais de mots de passe.' },
  },
  nothingThere: 'Aucune connexion importable n’y a été trouvée.',
  selected: (n, total) =>
    `${n} sur ${total} ${n === 0 || n === 1 ? 'sélectionnée' : 'sélectionnées'}`,
  withPassword: (n) => `${n} avec mot de passe (dans le trousseau)`,
  incomplete: (n) => `${n} ${n === 0 || n === 1 ? 'incomplète' : 'incomplètes'}`,
  userMissing: 'L’utilisateur manque – ajoutez-le dans la fenêtre après l’import.',
  hostMissing: 'L’hôte manque.',
  pathMissing: 'Le chemin du fichier manque.',
};
