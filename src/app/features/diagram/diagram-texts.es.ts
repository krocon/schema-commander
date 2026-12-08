import type { Translation } from '../../core/i18n/i18n';
import type { DIAGRAM_EN } from './diagram-texts';

const n = (count: number, one: string, many: string) =>
  count === 1 ? `1 ${one}` : `${count.toLocaleString('es')} ${many}`;

export const DIAGRAM_ES: Translation<typeof DIAGRAM_EN> = {
  title: (schema) => `Diagrama de ${schema}`,
  titleTable: (table) => `Diagrama en torno a ${table}`,
  loading: 'Leyendo el esquema…',
  failed: (why) => `No se pudo leer el esquema: ${why}`,
  empty: 'Este esquema no tiene tablas.',
  search: 'Buscar una tabla',
  detail: 'Mostrar',
  detailNames: 'solo nombres',
  detailKeys: 'claves',
  detailAll: 'todas las columnas',
  depth: 'Vecinas hasta',
  depthN: (depth) => (depth === 1 ? 'a 1 clave' : `a ${depth} claves`),
  zoomIn: 'Acercar',
  zoomOut: 'Alejar',
  fit: 'Mostrar todo',
  arrange: 'Reorganizar',
  tables: 'Tablas',
  relations: 'Relaciones',
  noRelations: 'No hay relaciones en este diagrama.',
  openData: 'Abrir datos',
  details: 'Detalles',
  remove: 'Quitar del diagrama',
  add: 'Añadir una tabla',
  addChoose: '– elegir –',
  addNeighbours: 'Añadir sus vecinas',
  saveSvg: 'Guardar como SVG…',
  copyMermaid: 'Copiar como Mermaid',
  copyDbml: 'Copiar como DBML',
  copied: 'Copiado.',
  saved: (file) => `Guardado como ${file}.`,
  saveFailed: 'No se pudo escribir el archivo.',
  close: 'Cerrar',
  drawing: (tables, relations) =>
    `${n(tables, 'tabla', 'tablas')}, ${n(relations, 'relación', 'relaciones')}`,
  drawingLabel: (tables, relations) =>
    `Diagrama con ${n(tables, 'tabla', 'tablas')} y ${n(relations, 'relación', 'relaciones')}; la lista contigua contiene lo mismo`,
  limited: (shown, all) =>
    `El esquema tiene ${n(all, 'tabla', 'tablas')}; se muestran las ${shown} con más relaciones. Añade otras desde la lista.`,
  cut: 'El esquema tiene más tablas de las que lee un diagrama.',
  outside: (count) =>
    count === 1
      ? '1 relación sale de este esquema y no se dibuja.'
      : `${count} relaciones salen de este esquema y no se dibujan.`,
  pointsTo: (columns, table, refColumns) => `${columns} → ${table} (${refColumns})`,
  pointedFrom: (table, columns, refColumns) => `${table} (${columns}) → ${refColumns}`,
  one: 'exactamente una',
  zeroOrOne: 'como máximo una',
  many: 'varias',
  virtual: 'definida aquí, no en la base de datos',
};
