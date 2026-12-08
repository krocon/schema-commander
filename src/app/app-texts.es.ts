import type { Translation } from './core/i18n/i18n';
import type { APP_EN } from './app-texts';

export const APP_ES: Translation<typeof APP_EN> = {
  noStar:
    'No hay ningún * para expandir en la posición del cursor, o no se conocen las columnas de sus tablas (¿está abierta la conexión?).',
  toolbar: 'Barra de herramientas',
  toggleSidebar: 'Mostrar u ocultar la barra lateral',
  runHint: 'Ejecutar la selección o la sentencia bajo el cursor',
  run: 'Ejecutar',
  runScriptHint: 'Ejecutar todo el script',
  script: 'Script',
  cancelHint: 'Cancelar la sentencia en ejecución',
  manualCommitHint: 'Confirmación manual: los cambios permanecen abiertos hasta que se confirman',
  autoCommitHint: 'Auto-commit: cada sentencia surte efecto de inmediato',
  txManual: 'Tx: manual',
  txAuto: 'Tx: auto',
  commitHint: 'Confirmar la transacción',
  commit: 'Confirmar',
  rollbackHint: 'Revertir la transacción',
  rollback: 'Revertir',
  notConnected: 'sin conexión',
  tlsUncheckedHint: 'No se verifica el certificado del servidor',
  tlsUnchecked: 'TLS sin verificar',
  palette: 'Paleta de comandos',
  colorScheme: 'Elegir un esquema de colores',
  sidebar: 'Barra lateral',
  sidebarView: 'Vista de la barra lateral',
  databaseHint: 'Conexiones y esquema',
  database: 'Base de datos',
  historyHint: 'Sentencias ejecutadas recientemente',
  history: 'Historial',
  savedHint: 'Consultas guardadas',
  saved: 'Guardadas',
  sidebarWidth: 'Ancho de la barra lateral',
  revealExport: 'Mostrar en el gestor de archivos',
  dismissExport: 'Cerrar el mensaje de exportación',
  caret: (line, column) => `Línea ${line}, columna ${column}`,
  copyAs: 'Copiar como',
  dropHint: 'Suelta aquí un archivo SQL',
  hostKeyTitle: 'Servidor SSH desconocido',
  hostKeyMessage: (host, keyType, fingerprint) =>
    `${host} presenta la clave ${keyType} ${fingerprint}. ¿Coincide la huella con la del servidor? Confía en ella solo entonces: se recordará y comprobará en adelante.`,
  trust: 'Confiar',
  txStillOpen:
    'La transacción sigue abierta: confirma o revierte primero y luego vuelve a auto-commit.',
  noTransactions:
    'Esta base de datos no tiene transacciones: cada sentencia queda aplicada al ejecutarse.',
  historyConnectionOn: 'El historial vuelve a registrar las sentencias de esta conexión.',
  historyConnectionOff: 'El historial ya no registra las sentencias de esta conexión.',
  historyOn: 'El historial está activado.',
  historyOff: 'El historial está desactivado.',
  confirmDangerousOn: 'Las sentencias destructivas vuelven a pedir confirmación en todas partes.',
  confirmDangerousOff:
    'Las sentencias destructivas ya no piden confirmación en conexiones no protegidas. Las conexiones protegidas siguen pidiéndola.',
  zen: (zenHint, paletteHint) =>
    `Modo Zen: solo las consultas.${zenHint} sale de él, la paleta de comandos${paletteHint} permanece.`,
  commitFailed: (problem) => `Error al confirmar: ${problem}`,
  rollbackFailed: (problem) => `Error al revertir: ${problem}`,
  theWindow: 'La ventana',
  editorNotEmpty:
    'El editor no está vacío: el historial no reemplaza el texto que has escrito. Abre el historial para insertar una sentencia.',
};
