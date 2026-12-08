import type { Translation } from '../../core/i18n/i18n';
import type { EDIT_EN } from './edit-texts';

export const EDIT_ES: Translation<typeof EDIT_EN> = {
  reasons: {
    noTable:
      'Las celdas se pueden editar en una tabla abierta desde el árbol de esquemas («Abrir datos»).',
    noSchema: 'No se conoce el esquema de la tabla: no se puede editar aquí.',
    noKey:
      'La tabla no tiene clave primaria: no se pueden distinguir sus filas, así que es de solo lectura.',
    keyMissing: 'La clave primaria no está entre las columnas mostradas: solo lectura.',
    readonly: 'Esta conexión es de solo lectura.',
    unknown: 'Todavía se están leyendo las columnas de la tabla.',
    local:
      'Restablece primero el orden y el filtro locales: las filas se editan en su posición en la tabla.',
    running: 'Todavía se están leyendo las filas.',
    unsupported:
      'Las filas de esta base de datos no se editan aquí: no tiene transacciones ni claves únicas para distinguirlas.',
  },
  noCell: 'Elige primero una celda.',
  noRowKey: 'La clave de esta fila es NULL: no se puede editar.',
  tooBig: 'Este valor es demasiado grande para editarlo aquí.',
  binary: 'Los datos binarios no se pueden editar aquí.',
  bar: 'Editar la celda',
  where: (row, column) => `Fila ${row} · ${column}`,
  value: 'Valor nuevo',
  setNull: 'NULL',
  setNullHint: 'Establecer la celda a NULL',
  setDefault: 'Predeterminado',
  setDefaultHint: 'Establecer la celda al valor predeterminado de su columna',
  take: 'Aceptar',
  cancel: 'Cancelar',
  problems: {
    notNull: 'La columna no admite NULL.',
    number: 'No es un número.',
    integer: 'No es un número entero.',
    bool: 'true o false.',
    json: 'No es un JSON válido.',
    tooLong: (max) =>
      `Supera el límite de ${max} ${max === 1 ? 'carácter' : 'caracteres'} de la columna.`,
    date: 'Una fecha se escribe 2026-11-11.',
  },
  pending: (cells, rows, inserts, deletes) =>
    `${[
      cells > 0
        ? `${cells === 1 ? '1 cambio' : `${cells} cambios`} en ${rows === 1 ? '1 fila' : `${rows} filas`}`
        : '',
      inserts > 0 ? (inserts === 1 ? '1 fila nueva' : `${inserts} filas nuevas`) : '',
      deletes > 0 ? (deletes === 1 ? '1 fila por eliminar' : `${deletes} filas por eliminar`) : '',
    ]
      .filter(Boolean)
      .join(', ')} – sin escribir`,
  preview: 'Vista previa',
  write: 'Escribir',
  discard: 'Descartar',
  undo: 'Deshacer',
  redo: 'Rehacer',
  nothing: 'No hay cambios para escribir.',
  tooMany: (max) =>
    `Más de ${max} ${max === 1 ? 'fila modificada' : 'filas modificadas'}: escríbelas por partes.`,
  written: (rows) => (rows === 1 ? '1 fila escrita.' : `${rows} filas escritas.`),
  conflict: (what) =>
    `Otra persona modificó ${what} mientras tanto (o ya no existe). No se escribió nada.`,
  conflictSome:
    'Otra persona modificó una fila mientras tanto (o ya no existe). No se escribió nada.',
  failed: (what, why) => `${what}: ${why} No se escribió nada.`,
  notWritten: (why) => `No se escribió nada: ${why}`,
  txOpen:
    'Hay una transacción abierta en esta pestaña: confírmala (commit) o reviértela (rollback) primero.',
  unknownOutcome:
    'Se perdió la conexión al confirmar: no se sabe si se escribieron las filas. Vuelve a leer la tabla para comprobarlo.',
  stale:
    'Estos cambios se hicieron en otra tabla, conexión o resultado distinto del que muestra ahora la pestaña. Solo se pueden descartar.',
  staleCell: 'Las filas se volvieron a leer desde que se abrió esta celda: ábrela de nuevo.',
  busy: 'Se están escribiendo los cambios.',
  blocksSwitch:
    'Hay cambios sin escribir todavía: escríbelos o descártalos antes de cambiar la conexión de la pestaña.',
  previewTitle: (rows) =>
    rows === 1 ? 'Se escribirá 1 sentencia' : `Se escribirán ${rows} sentencias`,
  previewNote:
    'Se muestran con los valores expandidos; se envían enlazados. Todo en una sola transacción: todo o nada.',
  locked: 'No se sobrescribe una fila que otra persona haya modificado mientras tanto.',
  unlocked:
    'Las filas se localizan solo por su clave: se sobrescribirá cualquier cambio hecho por otra persona.',
  close: 'Cerrar',
  discardTitle: '¿Descartar los cambios?',
  discardMessage: (cells) =>
    cells === 1
      ? 'Hay una celda modificada sin escribir. Se perderá si continúas.'
      : `Hay ${cells} celdas modificadas sin escribir. Se perderán si continúas.`,
  discardYes: 'Descartar',
  rowN: (n) => `Fila ${n}`,
  newRowsSpan: (from, to) => `Filas nuevas ${from}–${to} (una de ellas)`,
  notOneRow: (what) =>
    `${what} no afectó exactamente a una fila: fue modificada o desapareció, o un disparador o regla rechazó la sentencia. No se escribió nada.`,
  deleteTitle: '¿Eliminar filas?',
  deleteQuestion: (n, table) =>
    n === 1 ? `Se eliminará 1 fila de ${table}.` : `Se eliminarán ${n} filas de ${table}.`,
  deleteYes: 'Eliminar y escribir',
  newRowN: (n) => `Fila nueva ${n}`,
  rowDeleted: 'Esta fila está marcada para eliminarse: quita la marca para poder editarla.',
  tooManyRows: (max) => `Más de ${max} ${max === 1 ? 'fila marcada' : 'filas marcadas'}.`,
  duplicated: (n) =>
    n === 1 ? '1 fila duplicada como fila nueva.' : `${n} filas duplicadas como filas nuevas.`,
  nothingToPaste: 'No hay texto en el portapapeles.',
  nothingToFill:
    'Marca celdas de dos o más filas: el valor de la celda superior rellenará las de abajo.',
  pasteTitle: '¿Pegar el bloque?',
  pasteQuestion: (rows, columns, over, added) =>
    `${rows} ${rows === 1 ? 'fila' : 'filas'} de ${columns} ${columns === 1 ? 'celda' : 'celdas'}: se ${over === 1 ? 'sobrescribirá' : 'sobrescribirán'} ${over} ${over === 1 ? 'fila existente' : 'filas existentes'} y se ${added === 1 ? 'añadirá' : 'añadirán'} ${added} ${added === 1 ? 'fila nueva' : 'filas nuevas'}. Todavía no se escribe nada.`,
  pasteYes: 'Pegar',
  pasted: (cells, added, invalid, skipped, cut) =>
    [
      `${cells} ${cells === 1 ? 'celda pegada' : 'celdas pegadas'}`,
      added > 0 ? `${added} ${added === 1 ? 'fila nueva' : 'filas nuevas'}` : '',
      invalid > 0
        ? `${invalid} ${invalid === 1 ? 'celda contiene un valor que su columna no acepta (marcada)' : 'celdas contienen un valor que su columna no acepta (marcadas)'}`
        : '',
      skipped > 0
        ? `${skipped} ${skipped === 1 ? 'fila sin clave omitida' : 'filas sin clave omitidas'}`
        : '',
      cut ? 'el bloque superaba el máximo admitido de una vez' : '',
    ]
      .filter(Boolean)
      .join('; ') + '.',
  invalidCells: (n) =>
    n === 1
      ? 'Una celda contiene un valor que su columna no acepta (marcada). Corrígela primero.'
      : `${n} celdas contienen un valor que su columna no acepta (marcadas). Corrígelas primero.`,
  writtenAll: (deleted, changed, inserted, keys) =>
    [
      deleted > 0 ? `${deleted} ${deleted === 1 ? 'eliminada' : 'eliminadas'}` : '',
      changed > 0 ? `${changed} ${changed === 1 ? 'modificada' : 'modificadas'}` : '',
      inserted > 0 ? `${inserted} ${inserted === 1 ? 'insertada' : 'insertadas'}` : '',
    ]
      .filter(Boolean)
      .join(', ') +
    ' – escrito.' +
    (keys.length > 0 ? ` Claves nuevas: ${keys.join(', ')}.` : ''),
  previewCounts: (deleted, changed, inserted) =>
    `Filas por eliminar: ${deleted} · por modificar: ${changed} · por insertar: ${inserted}. En este orden.`,
  addRow: 'Fila nueva',
  marked: { null: 'NULL', default: 'DEFAULT' },
};
