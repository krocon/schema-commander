import type { Translation } from '../../core/i18n/i18n';
import type { COMPARE_EN } from './compare-texts';

const digits = (s: string) => {
  const d = String(s).replace(/\D/g, '');
  return d ? Number(d) : 0;
};

export const COMPARE_ES: Translation<typeof COMPARE_EN> = {
  title: 'Comparar resultados',
  left: 'Izquierda',
  right: 'Derecha',
  rowsOf: (rows) => `${rows} ${digits(rows) === 1 ? 'fila' : 'filas'}`,
  match: 'Emparejar filas por',
  byKey: 'columnas clave',
  byPosition: 'su posición',
  keys: 'Clave',
  ignore: 'Ignorar',
  column: 'Columna',
  columns: 'Columnas',
  tolerances: 'Considerar iguales',
  trim: 'Texto que solo difiere en espacios al principio o al final',
  ignoreCase: 'Texto que solo difiere en mayúsculas y minúsculas',
  round: 'Números iguales tras redondear a',
  decimals: 'decimales',
  decimalsLabel: 'Decimales',
  leftColumnsOnly: (names) => `Solo en el resultado izquierdo, sin comparar: ${names}`,
  rightColumnsOnly: (names) => `Solo en el resultado derecho, sin comparar: ${names}`,
  pairedByPosition:
    'Ningún nombre de columna aparece en ambos resultados: las columnas se emparejan por su posición.',
  problems: {
    same: 'Elija dos resultados diferentes.',
    noColumns: 'Los resultados no tienen ninguna columna en común.',
    noKey: 'Elija al menos una columna clave o compare por posición.',
  },
  tooFew:
    'Una pestaña necesita dos resultados para comparar: fije uno y vuelva a ejecutar, o ejecute un script.',
  compare: 'Comparar',
  cancel: 'Cancelar',
  close: 'Cerrar',
  stop: 'Detener',
  progress: (percent) => `Comparando… ${percent} %`,
  bar: 'Comparación',
  figures: {
    same: 'iguales',
    changed: 'modificadas',
    leftOnly: 'solo izquierda',
    rightOnly: 'solo derecha',
    duplicates: 'clave no única',
  },
  identical: 'Los resultados son iguales.',
  onlyDifferences: 'Solo diferencias',
  next: 'Siguiente diferencia',
  previous: 'Diferencia anterior',
  export: 'Exportar diferencias…',
  noMore: 'No hay más diferencias en esta dirección.',
  legend:
    '≡ igual · ← solo izquierda · → solo derecha · ≠← / ≠→ modificado (valores izquierda / derecha) · ‼ clave no única',
  duplicates: (keys, more) =>
    `Las claves que aparecen más de una vez no se emparejaron con nada: ${keys}${more ? ' …' : ''}`,
  changedColumns: (list) => `Diferencias por columna: ${list}`,
  cut: 'El resultado tiene más filas de las que se pueden conservar: las cifras son correctas, faltan filas.',
  sides: (left, right) => `${left} ↔ ${right}`,
};
