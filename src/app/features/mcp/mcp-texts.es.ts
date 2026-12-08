import type { McpTexts } from './mcp-texts';

export const MCP_ES: McpTexts = {
  title: 'Control de IA (MCP)',
  intro:
    'Un asistente de IA en este equipo (Claude Code y otros) puede leer la estructura de tus bases de datos, ejecutar consultas de lectura y proponer sentencias, solo mientras esté activado y dentro de los límites que permitas abajo.',
  leaves:
    'Lo que lee un asistente se envía al asistente y, por tanto, a su proveedor. Permite solo lo que pueda salir de este equipo.',
  enabled: 'El control de IA está activado',
  off: 'Desactivado: ningún puerto está escuchando y ningún asistente puede acceder a esta aplicación.',
  running:
    'Activado. Solo pueden conectarse programas de este equipo que puedan leer tus archivos.',
  connected: (n) =>
    n === 0
      ? 'Ningún asistente conectado'
      : n === 1
        ? '1 asistente conectado'
        : `${n} asistentes conectados`,
  disconnect: 'Desconectar',
  badge: (n) => (n === 1 ? 'IA conectada' : `IA conectada (${n})`),
  badgeHint: 'Hay un asistente de IA conectado. Abrir el control de IA.',
  setup: 'Configurar el asistente',
  sidecar: 'Programa del servidor MCP',
  sidecarMissing: 'No se encontró el programa junto a la aplicación. En desarrollo: pnpm mcp:dev.',
  copyCommand: 'Copiar el comando para Claude Code',
  copyConfig: 'Copiar la entrada para un archivo de configuración',
  copied: 'Copiado.',
  test: 'Probar la conexión',
  testing: 'Probando…',
  testOk: (server, version, tools) =>
    `Funciona: ${server} ${version}, ${tools} ${tools === 1 ? 'herramienta' : 'herramientas'}, y la aplicación respondió.`,
  testFailed: (step, code) => `Error en «${step}»: ${code}`,
  steps: {
    start: 'inicio del programa',
    initialize: 'establecimiento de conexión',
    tools: 'listado de herramientas',
    app: 'consulta a la aplicación',
  },
  limits: 'Qué puede salir',
  structureOnly: 'Solo estructura, nunca datos',
  maxRows: 'Filas por respuesta',
  maxChars: 'Caracteres por respuesta',
  exclude: 'Ocultar columnas de resultado cuyo nombre contenga',
  excludeHint:
    'Uno por línea. Siempre ocultos: password, passwd, pwd, secret, token, api_key, private_key, credential. Se basa en el nombre que tiene la columna en el resultado: una consulta que la renombre evita este filtro. Para datos que no deban salir, permite «solo estructura».',
  access: 'Qué puede hacer un asistente, por conexión',
  defaultAccess: 'Conexiones sin protección',
  connection: 'Conexión',
  level: 'Acceso',
  levels: {
    off: 'desactivado',
    schema: 'solo estructura',
    read: 'consultas de lectura',
    write: 'escritura como propuesta',
  },
  byDefault: (level) => `predeterminado (${level})`,
  protectedHint: 'protegida: desactivado salvo que indiques lo contrario',
  log: 'Registro',
  logHint:
    'Cada llamada de un asistente desde el inicio de la aplicación. Se guarda solo en memoria.',
  logEmpty: 'Aún no hay llamadas.',
  clearLog: 'Vaciar el registro',
  columns: {
    time: 'Hora',
    tool: 'Herramienta',
    connection: 'Conexión',
    statement: 'Sentencia',
    rows: 'Filas',
    outcome: 'Resultado',
  },
  ok: 'ok',
  close: 'Cerrar',
  proposalTitle: 'Un asistente de IA propone una sentencia',
  proposalWrites: 'Esta sentencia modifica los datos o la estructura.',
  proposalReads: 'Esta sentencia solo lee.',
  proposalOn: (connection) => `En: ${connection}`,
  proposalReason: 'Su motivo, con sus propias palabras',
  proposalNote:
    'Lee la sentencia en sí: el motivo es lo que dice el asistente, no lo que hace la sentencia. Se ejecuta como si la hubieras escrito tú, con las protecciones de la conexión.',
  proposalDangerous: 'Esta sentencia destruye datos o concede permisos (DROP, TRUNCATE, GRANT…).',
  proposalLines: (n) => `${n} ${n === 1 ? 'línea' : 'líneas'} – lee hasta el final.`,
  proposalExpired: 'El asistente ya no espera esta propuesta: no se ha ejecutado.',
  run: 'Ejecutar',
  toTab: 'Solo abrir en una pestaña',
  decline: 'Rechazar',
  unknownConnection: 'esta conexión ya no existe',
};
