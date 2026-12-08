import type { Translation } from '../../core/i18n/i18n';
import type { EDITOR_EN } from './editor-texts';

export const EDITOR_ES: Translation<typeof EDITOR_EN> = {
  running: (n, of) =>
    of > 1 ? `Ejecutando: sentencia ${n} de ${of}` : 'Esta sentencia se está ejecutando',
  label: 'Editor SQL',
  loadFailed: 'No se pudo cargar el editor.',
  loading: 'Cargando el editor…',
};
