import type { BackupTexts } from './backup-texts';

export const BACKUP_ES: BackupTexts = {
  backupTitle: (connection) => `Copia de seguridad de ${connection}`,
  restoreTitle: (connection) => `Restaurar en ${connection}`,
  checking: 'Buscando las herramientas de la base de datos…',
  tool: 'Herramienta',
  found: (version) => `encontrada: ${version}`,
  notFound: (name) => `${name} no está instalado en esta máquina.`,
  whereToGet: {
    postgres:
      'Viene con PostgreSQL y sus herramientas cliente (paquetes «postgresql-client» o «libpq»). Esta aplicación no descarga nada.',
    mysql:
      'Viene con MySQL o MariaDB y sus herramientas cliente (paquetes «mysql-client» o «mariadb-client»). Esta aplicación no descarga nada.',
  },
  path: (name) => `Ruta completa a ${name}`,
  pathHint: 'Déjalo vacío para buscar en las ubicaciones habituales.',
  checkAgain: 'Buscar de nuevo',
  older: (tool, server) =>
    `La herramienta es versión ${tool} y el servidor ${server}: una herramienta más antigua puede no escribir todo lo que tiene el servidor.`,
  noTool: {
    sqlserver:
      'SQL Server no tiene ninguna herramienta que inicie esta aplicación: la exportación simple de abajo escribe tablas y filas como SQL.',
    sqlite:
      'Una base de datos SQLite es un solo archivo: se copia de forma consistente mientras está en uso.',
  },
  scope: 'Qué incluir',
  wholeDatabase: 'Toda la base de datos',
  onlySchemas: (names) => `Solo el esquema ${names}`,
  onlyTables: (names) => `Solo la tabla ${names}`,
  content: 'Contenido',
  contents: { all: 'Estructura y filas', structure: 'Solo estructura', data: 'Solo filas' },
  format: 'Formato',
  formats: {
    sql: 'SQL (texto)',
    custom: 'Archivo de pg_dump (comprimido)',
    directory: 'Carpeta de pg_dump',
  },
  gzip: 'Comprimir (.gz)',
  noOwner: 'Sin propietarios ni permisos',
  inserts: 'Sentencias INSERT en lugar de COPY (más lento, más portable)',
  start: 'Crear copia de seguridad…',
  saveTitle: 'Guardar la copia de seguridad como',
  simple: 'Exportación simple',
  simpleHint:
    'Escrita por esta aplicación, sin las herramientas de la base de datos: las tablas de un esquema como sentencias CREATE e INSERT. No incluye: permisos, secuencias, columnas identity, comentarios ni rutinas.',
  simpleSchema: 'Esquema',
  simpleData: 'Con las filas',
  simpleStart: 'Exportación simple…',
  sqliteCopy: 'Copiar el archivo de la base de datos…',
  copied: (size) => `Copiado: ${size}.`,
  file: 'Archivo',
  chooseFile: 'Elegir un archivo…',
  chooseFolder: 'Elegir una carpeta (pg_dump)…',
  openTitle: 'Copia de seguridad a restaurar',
  kinds: {
    sql: 'SQL (texto)',
    sqlGzip: 'SQL (texto), comprimido',
    pgCustom: 'archivo de pg_dump',
    pgDirectory: 'carpeta de pg_dump',
  },
  notForThis:
    'Este archivo no es una copia de seguridad que esta base de datos pueda restaurar con sus herramientas.',
  options: 'Opciones',
  clean: 'Eliminar lo que contiene la copia antes de crearlo',
  singleTransaction: 'En una sola transacción: todo o nada',
  stopOnError: 'Detener en el primer error',
  writesInto: (database, connection) =>
    `Esto escribe en la base de datos «${database}» de ${connection}: se ejecutará todo lo que indique el archivo.`,
  trustFile:
    'Restaura solo archivos de confianza: una copia de seguridad en texto puede contener comandos de la herramienta que ejecuten programas en esta máquina.',
  readOnly: 'Esta conexión es de solo lectura: no se restaura nada en ella.',
  typeName: (name) => `Escribe el nombre de la conexión para continuar: ${name}`,
  typedName: 'Nombre de la conexión',
  understood: 'Sé que esto modifica la base de datos.',
  restore: 'Restaurar',
  output: 'Salida de la herramienta',
  running: 'En ejecución…',
  cancel: 'Cancelar',
  stop: 'Detener',
  close: 'Cerrar',
  done: (size) => `Listo: ${size}.`,
  doneWarnings: 'Listo, con errores que la herramienta ignoró: lee su salida.',
  stopped: 'Detenido: no ha quedado ningún resto.',
  failed: 'Error:',
};
