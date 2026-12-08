import type { Translation } from '../../core/i18n/i18n';
import type { THEME_PICKER_EN } from './theme-picker-texts';

export const THEME_PICKER_ES: Translation<typeof THEME_PICKER_EN> = {
  title: 'Esquema de colores',
  filter: 'Filtro',
  filterPlaceholder: 'Nombre, «claro» u «oscuro»',
  count: (shown, total) => `${shown} de ${total === 1 ? '1 esquema' : `${total} esquemas`}`,
  schemes: 'Esquemas de colores',
  followSystem: 'Seguir al sistema',
  own: 'Propios',
  dark: 'Oscuro',
  light: 'Claro',
  darkKind: 'oscuro',
  lightKind: 'claro',
  none: 'Ningún esquema coincide con el filtro.',
  ownNotice: (notice) => `Esquemas propios: ${notice}`,
  newFromChosen: 'Nuevo a partir del seleccionado…',
  newFromChosenHint: 'Crea una copia del esquema seleccionado y la abre para editarla',
  edit: 'Editar…',
  editHint: 'Solo se pueden editar tus propios esquemas',
  import: 'Importar…',
  hint: 'Las teclas de flecha muestran el esquema al instante, Intro lo conserva y Esc vuelve atrás.',
  importTitle: 'Importar esquema de colores',
  fileKind: 'Esquema de colores',
  notAScheme: 'El archivo no es un esquema de colores.',
};
