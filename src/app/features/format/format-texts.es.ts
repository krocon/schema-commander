import type { Translation } from '../../core/i18n/i18n';
import type { FORMAT_EN } from './format-texts';

export const FORMAT_ES: Translation<typeof FORMAT_EN> = {
  running: 'Formateando…',
  cancel: 'Cancelar',
  unchanged: 'Nada que cambiar: el texto ya está formateado así.',
  nothing: 'No hay nada que formatear aquí.',
  stale: 'El texto se modificó mientras se formateaba; se ha dejado tal cual.',
  busy: 'El formateo sigue en curso.',
  cancelled: 'El formateo se detuvo; el texto no ha cambiado.',
};
