import type { Translation } from '../../core/i18n/i18n';
import type { RELATION_EN } from './relation-texts';

export const RELATION_ES: Translation<typeof RELATION_EN> = {
  onlyTables:
    'Las relaciones se pueden seguir en una tabla abierta desde el árbol del esquema («Abrir datos»).',
  noCatalog: 'No se pudieron leer las claves foráneas de la tabla.',
  noRow: 'Selecciona primero una celda.',
  noKeys: (table) => `${table} no tiene ninguna clave foránea.`,
  noIncoming: (table) => `Ninguna tabla apunta a ${table}.`,
  nullKey: 'La clave aquí es NULL: no apunta a nada.',
  longKey: 'La clave es un texto muy largo: no se puede seguir desde aquí.',
  cut: (n) =>
    n === 1
      ? 'Demasiadas filas marcadas: solo se sigue la primera clave distinta.'
      : `Demasiadas filas marcadas: solo se siguen las primeras ${n} claves distintas.`,
  path: 'Ruta',
  back: 'Atrás',
  forward: 'Adelante',
  keyFilter: (columns, n) => `${columns}: ${n} ${n === 1 ? 'clave' : 'claves'}`,
  dropKeys: 'Mostrar toda la tabla',
  forwardTitle: (table) => `${table} apunta a`,
  backwardTitle: (table) => `${table} es referenciada por`,
  listLabel: 'Relaciones',
  own: 'propia',
  nothingThere: 'NULL',
  count: 'Contar',
  countAll: 'Contar todo',
  counting: '…',
  countFailed: '?',
  rows: (n) => (String(n).trim() === '1' ? '1 fila' : `${n} filas`),
  openHere: 'Abrir',
  openTab: 'Abrir en una nueva pestaña',
  close: 'Cerrar',
  peekTitle: (table) => `${table}`,
  peekNone: 'Ninguna fila tiene esta clave.',
  peekMore: (n) =>
    n === 1 ? 'Se muestra la primera fila.' : `Se muestran las primeras ${n} filas.`,
  rowN: (n) => `Fila ${n}`,
  nullValue: 'NULL',
  column: 'Columna',
  value: 'Valor',
  defineTitle: (table) => `Relaciones de ${table}`,
  defineIntro:
    'Cuando la base de datos no define una clave foránea, indica aquí adónde apunta una columna. Se guarda para esta conexión.',
  fromColumn: 'Columna',
  toSchema: 'Esquema',
  toTable: 'Tabla',
  toColumn: 'Columna de destino',
  offers: 'Deducido del nombre',
  add: 'Añadir',
  missing: 'Se necesitan una tabla y una columna.',
  yours: 'Tus relaciones de esta tabla',
  noneYet: 'Todavía ninguna.',
  remove: (text) => `Eliminar ${text}`,
};
