import type { Translation } from '../../core/i18n/i18n';
import type { UPDATE_EN } from './update-texts';

export const UPDATE_ES: Translation<typeof UPDATE_EN> = {
  title: 'Buscar actualizaciones',
  checking: 'Consultando en GitHub la última versión…',
  upToDate: (version) => `Schema Commander ${version} es la última versión.`,
  newer: (latest, current) => `La versión ${latest} está disponible. Tienes la ${current}.`,
  published: (day) => `Publicada el ${day}`,
  notesLabel: 'Notas de la versión',
  notesCut: 'Las notas son más largas; el resto está en la página de la versión.',
  failed: 'No se pudieron buscar actualizaciones.',
  noRelease: 'Todavía no se ha publicado ninguna versión.',
  privacy:
    'La comprobación pregunta a GitHub por la última versión. No se envía nada sobre ti ni sobre este equipo, y no se descarga ni instala nada.',
  openPage: 'Abrir página de descarga',
  openFailed: 'No se pudo abrir la página.',
  skip: 'Omitir esta versión',
  again: 'Comprobar de nuevo',
  close: 'Cerrar',
  available: (version) => `Versión ${version} disponible`,
  availableHint: 'Se ha publicado una nueva versión de Schema Commander',
};
