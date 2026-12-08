import type { Translation } from '../../core/i18n/i18n';
import type { PALETTE_EN } from './palette-texts';

export const PALETTE_ES: Translation<typeof PALETTE_EN> = {
  title: 'Paleta de comandos',
  search: 'Buscar un comando',
  placeholder: 'Buscar un comando…',
  commands: 'Comandos',
  none: 'Ningún comando coincide.',
  count: (n) => (n === 1 ? '1 comando' : `${n} comandos`),
  gotoTitle: 'Ir a cualquier elemento',
  gotoSearch: 'Buscar tablas, vistas, rutinas, pestañas y conexiones',
  gotoPlaceholder:
    'Ir a… (t: tablas, c: columnas, f: rutinas, q: consultas guardadas, @ conexiones, > comandos)',
  gotoList: 'Coincidencias',
  gotoNone: 'Nada coincide.',
  gotoReading: 'Leyendo los nombres de la base de datos…',
  gotoNoSaved: 'Ninguna consulta guardada coincide.',
  gotoSavedKeys: 'Intro: abrir · Alt+Intro: insertar texto · Ctrl/⌘+Intro: abrir y ejecutar',
  gotoCount: (n) => (n === 1 ? '1 coincidencia' : `${n} coincidencias`),
  gotoCountOf: (shown, all) =>
    `${shown} de ${all} ${all === 1 ? 'coincidencia' : 'coincidencias'} – escribe más para acotar`,
  gotoKeys:
    'Intro: abrir · Mayús+Intro: detalles · Alt+Intro: insertar nombre · Ctrl/⌘+Intro: SELECT · Ctrl/⌘+Mayús+Intro: mostrar en el árbol',
  kinds: {
    table: 'Tabla',
    view: 'Vista',
    matview: 'Vista materializada',
    routine: 'Rutina',
    sequence: 'Secuencia',
    column: 'Columna',
    tab: 'Pestaña abierta',
    connection: 'Conexión',
    saved: 'Consulta guardada',
  },
  icons: {
    table: 'T',
    view: 'V',
    matview: 'M',
    routine: 'ƒ',
    sequence: '#',
    column: 'c',
    tab: '▭',
    connection: '@',
    saved: 'Q',
  },
};
