import type { Translation } from '../../core/i18n/i18n';
import type { SERVER_SEARCH_EN } from './server-search-texts';

const n = (count: number, one: string, many: string) =>
  count === 1 ? `1 ${one}` : `${count.toLocaleString('es')} ${many}`;

const digits = (s: string) => {
  const d = String(s).replace(/\D/g, '');
  return d ? Number(d) : 0;
};

export const SERVER_SEARCH_ES: Translation<typeof SERVER_SEARCH_EN> = {
  title: 'Buscar en el servidor',
  titleTable: (table) => `Buscar en ${table}`,
  text: 'Texto',
  mode: 'Coincidencia',
  contains: 'contiene',
  exact: 'es exactamente',
  regex: 'expresión regular',
  caseSensitive: 'Distinguir mayúsculas y minúsculas',
  where: 'Buscar en',
  data: 'Filas de tablas',
  sources:
    'Definiciones (vistas, rutinas, disparadores, restricciones CHECK, valores predeterminados, comentarios)',
  names: 'Nombres de objetos',
  columns: 'Columnas',
  columnsText: 'textos',
  columnsNumbers: 'textos y números',
  columnsAll: 'todo excepto datos binarios',
  schemas: 'Esquemas',
  allSchemas: 'ninguno marcado: todos',
  maxHits: 'Coincidencias por tabla',
  timeout: 'Segundos por tabla (0: sin límite)',
  skipOver: 'Omitir tablas con más filas que (0: ninguna)',
  readOnly: 'La búsqueda es de solo lectura: una tabla tras otra.',
  guarded: 'Esta conexión está protegida: la búsqueda lee todas las tablas permitidas.',
  start: 'Buscar',
  stop: 'Detener',
  close: 'Cerrar',
  copy: 'Copiar resultados',
  copied: 'Resultados copiados.',
  preparing: 'Leyendo tablas…',
  progress: (done, total, table) =>
    `Tabla ${done.toLocaleString('es')} de ${total.toLocaleString('es')}: ${table}`,
  found: (rows, sources) =>
    `Encontrado: ${n(rows, 'fila', 'filas')}, ${n(sources, 'definición', 'definiciones')}.`,
  stopped: 'Detenido.',
  lost: 'Se perdió la conexión.',
  moreSources: 'Hay más definiciones con el texto de las que se muestran.',
  leftOut: (count) => `${n(count, 'tabla omitida', 'tablas omitidas')}.`,
  failed: (why) => `La búsqueda falló: ${why}`,
  rowsHeading: 'Filas',
  sourcesHeading: 'Definiciones',
  skippedHeading: 'Omitidas',
  more: 'más filas',
  openRows: 'Mostrar filas',
  openRowsOf: (table, column) => `Mostrar las filas de ${table} donde ${column} contiene el texto`,
  openDefinition: 'Mostrar definición',
  openDefinitionOf: (name) => `Mostrar la definición de ${name}`,
  line: (line) => `línea ${line}`,
  anyColumn: '(columna desconocida)',
  kinds: {
    view: 'Vista',
    matview: 'Vista materializada',
    routine: 'Rutina',
    trigger: 'Disparador',
    check: 'Restricción CHECK',
    default: 'Valor predeterminado',
    comment: 'Comentario',
    table: 'Tabla',
    name: 'Nombre',
  },
  skipLarge: (rows) => `aproximadamente ${rows} ${digits(rows) === 1 ? 'fila' : 'filas'}`,
  skipNoColumns: 'ninguna columna del tipo buscado',
  skipTimeout: 'tardó demasiado',
  nothing: 'No se encontró nada.',
  notConnected: 'Abra primero una conexión.',
};
