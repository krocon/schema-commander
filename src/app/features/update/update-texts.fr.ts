import type { Translation } from '../../core/i18n/i18n';
import type { UPDATE_EN } from './update-texts';

export const UPDATE_FR: Translation<typeof UPDATE_EN> = {
  title: 'Rechercher des mises à jour',
  checking: 'Interrogation de GitHub pour la dernière version…',
  upToDate: (version) => `Schema Commander ${version} est la dernière version.`,
  newer: (latest, current) =>
    `La version ${latest} est disponible. Vous utilisez la version ${current}.`,
  published: (day) => `Publiée le ${day}`,
  notesLabel: 'Notes de version',
  notesCut: 'Les notes sont plus longues ; la suite se trouve sur la page de la version.',
  failed: 'Impossible de rechercher des mises à jour.',
  noRelease: 'Aucune version n’a encore été publiée.',
  privacy:
    'La vérification interroge GitHub pour connaître la dernière version. Aucune information sur vous ou cet ordinateur n’est envoyée, rien n’est téléchargé ni installé.',
  openPage: 'Ouvrir la page de téléchargement',
  openFailed: 'Impossible d’ouvrir la page.',
  skip: 'Ignorer cette version',
  again: 'Vérifier à nouveau',
  close: 'Fermer',
  available: (version) => `Version ${version} disponible`,
  availableHint: 'Une nouvelle version de Schema Commander est sortie',
};
