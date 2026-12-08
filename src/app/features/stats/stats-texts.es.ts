import type { Translation } from '../../core/i18n/i18n';
import type { STATS_EN } from './stats-texts';

const digits = (s: string) => {
  const d = String(s).replace(/\D/g, '');
  return d ? Number(d) : 0;
};

export const STATS_ES: Translation<typeof STATS_EN> = {
  labels: {
    cells: 'Cantidad',
    nonNull: 'No NULL',
    distinct: 'Distintos',
    sum: 'Suma',
    mean: 'Media',
    min: 'Mín.',
    max: 'Máx.',
    first: 'Primero',
    last: 'Último',
    span: 'Intervalo',
    shortest: 'Más corto',
    longest: 'Más largo',
  },
  working: '…',
  region: 'Estadísticas de la selección',
  copyHint: (label) => `Copiar: ${label}`,
  copied: (label) => `${label} copiado.`,
  ignored: (n) => (n === 1 ? '1 celda no es un número' : `${n} celdas no son números`),
  moreThan: (n) => `más de ${n}`,
  days: (n) => `${n} ${digits(n) === 1 ? 'día' : 'días'}`,
  chars: (n) => `${n} ${digits(n) === 1 ? 'carácter' : 'caracteres'}`,
  noSum: 'La selección no tiene suma: no contiene números.',
  noCell: 'Elija primero una celda: se resumirá su columna.',
  summaryTitle: (column) => `Columna ${column}`,
  summaryWorking: 'Leyendo la columna…',
  summaryFailed: (why) => `No se pudo resumir la columna: ${why}`,
  figure: 'Métrica',
  value: 'Valor',
  inStatus: 'Barra de estado',
  inStatusHint: (label) => `Mostrar «${label}» en la barra de estado`,
  copy: 'Copiar',
  top: 'Valores más frecuentes',
  topPartial:
    'La columna tiene muchísimos valores distintos: es posible que falten algunos en la lista.',
  times: 'Cantidad',
  share: 'Proporción',
  nullValue: 'NULL',
  emptyText: '(vacío)',
  close: 'Cerrar',
};
