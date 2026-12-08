import type { Translation } from '../../core/i18n/i18n';
import type { PLAN_EN } from './plan-texts';

export const PLAN_ES: Translation<typeof PLAN_EN> = {
  locale: 'es',
  title: 'Plan de ejecución',
  estimated: 'estimado – no se ejecutó nada',
  analyzed: 'con ejecución – la sentencia se ejecutó y se revirtió',
  loading: 'Consultando a la base de datos…',
  failed: (why) => `Sin plan: ${why}`,
  noStatement: 'No hay ninguna sentencia en la posición del cursor.',
  unknown:
    'Este plan tiene un formato que la aplicación no conoce. Se muestra tal como lo devolvió la base de datos.',
  cut: 'El plan tiene más operaciones de las que se muestran.',
  operation: 'Operación',
  object: 'Objeto',
  estRows: 'Filas est.',
  actRows: 'Filas',
  factor: 'Desviación',
  self: 'Tiempo propio',
  total: 'Tiempo total',
  cost: 'Coste',
  buffers: 'Páginas',
  loops: 'Bucles',
  expand: (op) => `Mostrar lo que hay debajo de ${op}`,
  collapse: (op) => `Ocultar lo que hay debajo de ${op}`,
  details: 'Detalles',
  noNode: 'Selecciona una operación para ver lo que indica la base de datos sobre ella.',
  hintsHeading: 'Conviene revisar',
  hintNote: 'Pistas, no veredictos: reglas generales que no conocen tus datos.',
  hints: {
    scanFilter:
      'Se lee una tabla completa y se descarta la mayoría de sus filas: un índice sobre la condición podría ayudar.',
    sortOnDisk: 'Una ordenación no cupo en memoria y pasó a disco.',
    misestimate:
      'Las filas devueltas difieren de la estimación por un factor de diez o más: las estadísticas podrían estar desactualizadas.',
    manyLoops: 'Esto se ejecutó mil veces o más (lado interno de un bucle).',
  },
  raw: 'Plan tal como lo devolvió la base de datos',
  showRaw: 'Mostrar plan sin procesar',
  hideRaw: 'Ocultar plan sin procesar',
  runAnalyze: 'Plan con ejecución…',
  runEstimate: 'Estimar de nuevo',
  copy: 'Copiar como texto',
  copied: 'Copiado.',
  save: 'Guardar plan sin procesar…',
  saved: (file) => `Guardado como ${file}.`,
  saveFailed: 'No se pudo escribir el archivo.',
  close: 'Cerrar',
  analyzeTitle: '¿Ejecutar la sentencia para obtener su plan?',
  analyzeQuestion:
    'Para medir, la base de datos ejecuta la sentencia. La aplicación la revierte después, pero llega a ejecutarse con sus bloqueos, sus disparadores y cualquier efecto fuera de la base de datos.',
  analyzeYes: 'Ejecutar y revertir',
};
