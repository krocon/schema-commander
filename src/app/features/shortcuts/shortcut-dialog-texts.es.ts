import type { Translation } from '../../core/i18n/i18n';
import type { SHORTCUT_DIALOG_EN } from './shortcut-dialog-texts';

export const SHORTCUT_DIALOG_ES: Translation<typeof SHORTCUT_DIALOG_EN> = {
  title: 'Atajos de teclado',
  searchActions: 'Buscar acciones',
  searchPlaceholder: 'Buscar: nombre, id o atajo',
  resetAll: 'Restablecer todo',
  edit: 'Editar',
  confirmResetAll: (n) =>
    n === 1
      ? '¿Descartar 1 atajo propio y restaurar el valor predeterminado?'
      : `¿Descartar ${n} atajos propios y restaurar los valores predeterminados?`,
  takenBy: (shortcut, action) => `${shortcut} ya está asignado a «${action}».`,
  replace: 'Reemplazar',
  reserved: (shortcut, reason) => `${shortcut} está reservado: ${reason}.`,
  pressKeys: 'Pulse las teclas… (Esc cancela)',
  removeKey: (key) => `Quitar ${key}`,
  record: 'Grabar',
  rebind: (action) => `Reasignar: ${action}`,
  another: 'Otro atajo',
  anotherFor: (action) => `Otro atajo: ${action}`,
  resetFor: (action) => `Restablecer: ${action}`,
  noAction: 'Ninguna acción coincide.',
  note:
    'Atenuado: sin efecto aquí en este momento. Durante la grabación, los atajos de la barra de ' +
    'menús también se desactivan. Las teclas en diálogos, menús y el editor (buscar, copiar…) son ' +
    'fijas.',
};
