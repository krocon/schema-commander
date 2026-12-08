import type { StructureTexts } from './structure-texts';

export const STRUCTURE_FR: StructureTexts = {
  editTitle: (table) => `Structure de ${table}`,
  newTitle: (schema) => (schema ? `Nouvelle table dans ${schema}` : 'Nouvelle table'),
  dropTitle: (table) => `Supprimer ${table}`,
  truncateTitle: (table) => `Vider ${table}`,
  duplicateTitle: (table) => `Dupliquer ${table}`,
  loading: 'Lecture de la table…',
  tableName: 'Nom de la table',
  columns: 'Colonnes',
  name: 'Nom',
  type: 'Type',
  notNull: 'NOT NULL',
  default: 'Par défaut',
  primaryKey: 'Clé',
  addColumn: 'Ajouter une colonne',
  moveUp: (name) => `Monter ${name}`,
  moveDown: (name) => `Descendre ${name}`,
  remove: (name) => `Supprimer ${name}`,
  unnamed: 'cette ligne',
  indexes: 'Index',
  indexColumns: 'Colonnes (a, b)',
  unique: 'Unique',
  addIndex: 'Ajouter un index',
  statementOnly: 'défini par son instruction (expression, ordre ou condition) : non modifiable ici',
  foreignKeys: 'Clés étrangères',
  refTable: 'Référence (table)',
  refColumns: 'Ses colonnes',
  addKey: 'Ajouter une clé étrangère',
  checks: 'Contraintes CHECK',
  expression: 'Condition',
  addCheck: 'Ajouter une contrainte CHECK',
  copyName: 'Nom de la copie',
  withData: 'Avec les lignes de la table',
  preview: 'Afficher les instructions',
  back: 'Retour à la structure',
  nothing: 'Aucune modification : il n’y a rien à exécuter.',
  changes: 'Modifications',
  statements: 'Instructions',
  ops: {
    createTable: 'Créer la table',
    renameTable: 'Renommer la table',
    addColumn: 'Nouvelle colonne',
    dropColumn: 'Supprimer la colonne',
    renameColumn: 'Renommer la colonne',
    changeColumn: 'Modifier la colonne',
    changeKey: 'Clé primaire',
    addIndex: 'Nouvel index',
    dropIndex: 'Supprimer l’index',
    changeIndex: 'Modifier l’index',
    addForeignKey: 'Nouvelle clé étrangère',
    dropForeignKey: 'Supprimer la clé étrangère',
    changeForeignKey: 'Modifier la clé étrangère',
    addCheck: 'Nouvelle contrainte CHECK',
    dropCheck: 'Supprimer la contrainte CHECK',
    changeCheck: 'Modifier la contrainte CHECK',
  },
  danger: 'Risque de perte de données',
  remark: 'Non généré',
  transactional:
    'Toutes les instructions s’exécutent dans une seule transaction : si l’une échoue, rien n’est modifié.',
  notTransactional:
    'Cette base de données valide chaque instruction de ce type séparément : si l’une échoue, les précédentes restent appliquées.',
  incomplete:
    'Une partie de cette modification n’est pas générée (voir les remarques) : elle ne peut pas être exécutée telle quelle. Ouvrez-la en tant que script pour la compléter à la main – ou revenez en arrière et modifiez moins d’éléments.',
  understood: 'J’ai lu les étapes signalées : elles peuvent entraîner une perte de données.',
  readOnly: 'Cette connexion est en lecture seule : la structure ne peut pas être modifiée ici.',
  run: 'Exécuter',
  running: 'Exécution…',
  toEditor: 'Ouvrir en tant que script',
  toEditorHint:
    'Un nouvel onglet avec les instructions à lire et modifier ; les étapes pouvant faire perdre des données y figurent en commentaires',
  scriptHeader: (what) => `${what} – proposition : lisez-la, modifiez-la, exécutez-la vous-même.`,
  cancel: 'Annuler',
  close: 'Fermer',
  done: (statements) =>
    statements === 0 || statements === 1
      ? `Terminé : ${statements} instruction.`
      : `Terminé : ${statements} instructions.`,
  failedAt: (at, of) => `L’instruction ${at} sur ${of} a échoué :`,
  rolledBack: 'Tout a été annulé : rien n’a été modifié.',
  partly: (done) =>
    done === 1
      ? 'L’instruction précédente a été validée et reste appliquée.'
      : `Les ${done} instructions précédentes ont été validées et restent appliquées.`,
  problems: {
    noName: 'La table doit avoir un nom.',
    noColumns: 'Une table doit avoir au moins une colonne.',
    columnNoName: 'Chaque colonne doit avoir un nom.',
    columnNoType: 'Chaque colonne doit avoir un type.',
    duplicateColumn: 'Deux colonnes portent le même nom.',
    indexNoColumns: 'Un index doit contenir au moins une colonne.',
    partNoName: 'Chaque index et chaque contrainte CHECK doit avoir un nom.',
    unknownColumn:
      'Un index ou une clé étrangère référence une colonne que la table ne possède pas.',
    keyIncomplete:
      'Une clé étrangère nécessite des colonnes, une table cible et autant de colonnes dans celle-ci.',
    checkEmpty: 'Une contrainte CHECK doit avoir une condition.',
    lineBreak:
      'Les noms, types, valeurs par défaut et conditions doivent tenir sur une seule ligne.',
  },
  source: {
    header: (name) => `Définition de ${name} : modifiez-la et exécutez-la pour enregistrer.`,
    noReplace:
      'Cette base de données ne peut pas remplacer l’objet en une seule instruction : supprimez-le d’abord, puis exécutez ceci.',
    none: 'La base de données ne fournit aucune instruction pour cet objet.',
  },
};
