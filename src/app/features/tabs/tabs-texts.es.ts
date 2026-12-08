import type { Translation } from '../../core/i18n/i18n';
import type { TABS_EN } from './tabs-texts';

export const TABS_ES: Translation<typeof TABS_EN> = {
  errorCode: 'Código',
  errorDetail: 'Detalle',
  errorHint: 'Sugerencia',
  errorContext: 'Contexto',
  errorObject: 'Objeto',
  errorGoTo: 'Ir al lugar',
  errorCopy: 'Copiar mensaje',
  errorShowTable: (table) => `Detalles de ${table}`,
  editorLabel: (title) => `Editor SQL: ${title}`,
  loadingText: 'Cargando el texto…',
  resultWidth: 'Ancho del área de resultados',
  resultHeight: 'Alto del área de resultados',
  result: 'Resultado',
  results: 'Resultados',
  messages: 'Mensajes',
  compareTitle: (left, right) => `${left} ↔ ${right}`,
  pinResult: 'Fijar: conservar este resultado cuando comience la siguiente ejecución',
  unpinResult: 'Desfijar: este resultado se perderá en la siguiente ejecución',
  closeResult: 'Cerrar este resultado',
  renameResult: 'Nombre del resultado',
  renameHint: 'Doble clic o F2 para renombrar',
  pinnedMark: 'fijado',
  compareMark: 'comparación',
  keptUsage: (results, size) =>
    results === 1
      ? `1 resultado conservado · ${size}`
      : `${results} resultados conservados · ${size}`,
  releaseKept: 'Cerrar resultados conservados',
  releaseKeptHint: 'Cierra todos los resultados conservados de esta pestaña y libera su memoria',
  noMessages: 'Aún no hay mensajes.',
  runningNow: 'Ejecutando…',
  cancelledNow: 'Cancelado.',
  noResult: 'Aún no hay resultado.',

  rows: (n, rows) => (n === 1 ? `${rows} fila` : `${rows} filas`),
  rowsChanged: (n, rows) => (n === 1 ? `${rows} fila modificada` : `${rows} filas modificadas`),
  truncated: ' (truncado)',
  error: 'Error',
  cancelled: 'Cancelado',
  notRun: 'Sin ejecutar',
  ready: 'Listo',
  resultNotKept: (rows, kept) =>
    `Este resultado (${rows === 1 ? '1 fila' : `${rows} filas`}) no se conservó: una ejecución conserva ${kept === 1 ? 'el primer resultado' : `los primeros ${kept} resultados`}. Ejecuta la sentencia por separado para verlo.`,
  position: (at, total) => ` (${at} de ${total})`,
  rowsRead: (rows) => ` · ${rows} filas leídas`,
  statements: (n) => (n === 1 ? '1 sentencia' : `${n} sentencias`),
  executed: (n) => (n === 1 ? '1 ejecutada' : `${n} ejecutadas`),
  withError: (n) => `${n} con error`,
  someCancelled: (n) => (n === 1 ? '1 cancelada' : `${n} canceladas`),
  someNotRun: (n) => `${n} sin ejecutar`,

  txUnknown: 'Transacción: estado desconocido (el servidor no respondió)',
  txFailed: (lasted) =>
    `Transacción fallida – solo es posible revertirla (abierta desde hace ${lasted})`,
  txOpen: (lasted, statements, holdsLocks) =>
    `Transacción abierta desde hace ${lasted} · ${statements === 1 ? '1 sentencia' : `${statements} sentencias`}${holdsLocks ? ' – mantiene bloqueos' : ''}`,
  closeQuestion: (what, tabs) =>
    `${what} tiene ${tabs === 1 ? 'una transacción abierta' : `${tabs} pestañas con una transacción abierta`}. Lo que no se confirme se perderá.`,
  theTab: (title) => `La pestaña «${title}»`,
  openTransaction: 'Transacción abierta',
  commit: 'Confirmar',
  rollback: 'Revertir',
  txNotEnded: (problem) => `No se pudo finalizar la transacción: ${problem}`,
  txBlocksSwitch:
    'Esta pestaña tiene una transacción abierta: confirma o revierte primero y luego cambia de conexión.',
  connectionLostInTx:
    'Se perdió la conexión en medio de una transacción. Lo que no se confirmó se revirtió o su estado es desconocido; comprueba el estado.',
  txCommitted: 'Transacción confirmada',
  txRolledBack: 'Transacción revertida',

  untitled: 'Consulta',
  utf8WithBom: 'UTF-8 con BOM',
  allFiles: 'Todos los archivos',
  openSqlFile: 'Abrir archivo SQL',
  saveSqlFile: 'Guardar archivo SQL',
  savedAsUtf8: (file) =>
    `${file} se guardó como UTF-8: la codificación anterior no puede representar todos los caracteres del texto.`,
};
