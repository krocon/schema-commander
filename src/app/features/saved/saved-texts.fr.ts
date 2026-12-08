import type { Translation } from '../../core/i18n/i18n';
import type { SAVED_EN } from './saved-texts';

export const SAVED_FR: Translation<typeof SAVED_EN> = {
  search: 'Rechercher dans les requêtes enregistrées',
  tree: 'Requêtes enregistrées',
  empty:
    'Aucune requête enregistrée pour le moment. « Enregistrer comme requête… » conserve ici le texte d’un onglet.',
  nothingFound: 'Aucune requête enregistrée ne correspond.',
  reading: 'Lecture…',
  truncated: 'Ce dossier contient plus de fichiers qu’il n’en est affiché.',
  folderCount: (n) => (n <= 1 ? `${n} requête` : `${n} requêtes`),
  open: 'Ouvrir',
  openHint: 'Ouvrir dans un nouvel onglet (Entrée)',
  insert: 'Insérer',
  insertHint: 'Insérer dans l’éditeur (Alt+Entrée)',
  run: 'Exécuter',
  runHint: 'Ouvrir dans un nouvel onglet et exécuter (Ctrl/Cmd+Entrée)',
  edit: 'Propriétés…',
  delete: 'Supprimer',
  deleteTitle: 'Supprimer la requête enregistrée',
  deleteQuestion: (name) =>
    `« ${name} » sera déplacée vers la corbeille du système. Elle pourra y être récupérée.`,
  folder: 'Dossier des requêtes enregistrées',
  chooseFolder: 'Choisir un dossier…',
  defaultFolder: 'Utiliser le dossier par défaut',
  folderGone:
    'Le dossier des requêtes enregistrées n’existe plus ; le dossier par défaut est utilisé.',
  saved: (name) => `« ${name} » a été enregistrée.`,
  nothingToSave: 'Il n’y a aucun texte à enregistrer.',
  saveTitle: 'Enregistrer comme requête',
  editTitle: 'Propriétés de la requête enregistrée',
  name: 'Nom',
  folderField: 'Dossier',
  folderHint:
    'Vide = dossier racine ; a/b = dossier b dans le dossier a. Les nouveaux dossiers sont créés.',
  description: 'Description',
  tags: 'Étiquettes',
  tagsHint: 'Séparées par des virgules.',
  bind: (connection) => `Associée à la connexion « ${connection} »`,
  bindNone: 'Associée à une connexion',
  bindHint: 'Ouverte depuis ici, la requête démarre sur cette connexion.',
  save: 'Enregistrer',
  nameMissing: 'Une requête enregistrée doit avoir un nom.',
  folderInvalid: 'Ce n’est pas un nom de dossier valide.',
  preview: 'Aperçu',
  boundTo: (connection) => `Connexion : ${connection}`,
};
