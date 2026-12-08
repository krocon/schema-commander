import type { Translation } from '../../core/i18n/i18n';
import type { RESULTS_EN } from './results-texts';

const digits = (s: string) => {
  const d = String(s).replace(/\D/g, '');
  return d ? Number(d) : 0;
};

export const RESULTS_ES: Translation<typeof RESULTS_EN> = {
  loadingRows: 'Cargando filas…',
  formats: {
    tsv: 'TSV (para hojas de cálculo)',
    csv: 'CSV',
    json: 'JSON',
    markdown: 'Tabla Markdown',
    html: 'Tabla HTML',
    insert: 'Sentencias INSERT',
    inlist: 'IN (…): lista de la primera columna',
    where: 'Condición WHERE',
    values: 'Valores de la primera columna',
  },
  bigCopyQuestion: (rows, cells) =>
    `¿Copiar ${rows} ${digits(rows) === 1 ? 'fila' : 'filas'} (${cells} ${digits(cells) === 1 ? 'celda' : 'celdas'}) al portapapeles? Esto puede tardar un poco y consumir mucha memoria.`,
  copied: (n, rows, format) => `${rows} ${n === 1 ? 'fila copiada' : 'filas copiadas'} (${format})`,
  tablePlaceholder: 'nombre_tabla',
  bigCopyTitle: 'Mucho contenido por copiar',
  copy: 'Copiar',
  copying: 'Copiando…',
  copyCancelled: 'Copia cancelada.',
  tooLarge: 'Demasiado grande para el portapapeles (más de 256 MB de texto). Seleccione menos.',
  notCopied: (reason) => `No copiado: ${reason}`,
  copiedText: 'Copiado.',
};
