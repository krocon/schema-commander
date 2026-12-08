import type { Translation } from '../../core/i18n/i18n';
import type { FIND_EN } from './find-texts';

function isOne(n: string): boolean {
  return String(n).trim() === '1';
}

export const FIND_ES: Translation<typeof FIND_EN> = {
  bar: 'Buscar en el resultado',
  field: 'Buscar',
  placeholder: 'Buscar en el resultado',
  caseSensitive: 'Distinguir mayúsculas y minúsculas',
  wholeWord: 'Palabra completa',
  regex: 'Expresión regular',
  inColumn: 'Buscar en',
  allColumns: 'Todas las columnas',
  previous: 'Coincidencia anterior',
  next: 'Coincidencia siguiente',
  close: 'Cerrar la búsqueda',
  none: 'Sin coincidencias',
  hits: (n) => (isOne(n) ? '1 coincidencia' : `${n} coincidencias`),
  hitOf: (at, n) => `${at} de ${n}`,
  counting: (n) => `${n} ${isOne(n) ? 'coincidencia' : 'coincidencias'} hasta ahora…`,
  manyHits: (kept) =>
    isOne(kept)
      ? 'Solo se marca y recorre la primera coincidencia.'
      : `Solo se marcan y recorren las primeras ${kept} coincidencias.`,
  badPattern: (why) => `No es una expresión regular: ${why}`,
  row: 'Fila',
  goToRow: 'Ir a la fila',
  go: 'Ir',
  noOther: 'No hay otro valor más abajo en esta columna.',
  noNull: 'No hay ningún NULL más abajo en esta columna.',
  noCursor: 'Selecciona primero una celda.',
  noResult: 'No hay ningún resultado en el que buscar.',
  columns: 'Columnas',
  columnsTitle: 'Columnas del resultado',
  columnFilter: 'Filtrar columnas',
  columnList: 'Columnas',
  shown: 'Visible',
  pinned: 'Fijada',
  showColumn: (name) => `Mostrar ${name}`,
  pinColumn: (name) => `Fijar ${name} a la izquierda`,
  moveUp: (name) => `Mover ${name} hacia delante`,
  moveDown: (name) => `Mover ${name} hacia atrás`,
  jump: 'Ir a la columna',
  showAll: 'Mostrar todas',
  fit: 'Ajustar todos los anchos',
  reset: 'Restablecer',
  done: 'Cerrar',
  hint: 'Intro va a la columna; Alt+↑/↓ la mueve.',
  noColumns: 'Ninguna columna coincide.',
  columnCount: (shown, all) => `${shown} de ${all} ${shown === 1 ? 'visible' : 'visibles'}`,
};
