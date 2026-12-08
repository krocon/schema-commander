import type { Translation } from '../../core/i18n/i18n';
import type { THEME_EDITOR_EN } from './theme-editor-texts';

export const THEME_EDITOR_ES: Translation<typeof THEME_EDITOR_EN> = {
  title: 'Editar esquema',
  brightness: 'Brillo',
  dark: 'oscuro',
  light: 'claro',
  filter: 'Filtro',
  filterPlaceholder: 'Nombre de un token',
  dropped: (n, names) =>
    n === 1
      ? `Se descartó 1 entrada del archivo: ${names}`
      : `Se descartaron ${n} entradas del archivo: ${names}`,
  chooseColor: (token) => `${token}, elegir color`,
  valueOf: (token) => `${token}, valor`,
  resetToken: (token) => `Restablecer ${token}`,
  resetHint: 'Restablecer al valor de la base',
  noToken: 'Ningún token coincide con el filtro.',
  allPairsOk: 'Todos los pares de contraste cumplen WCAG AA.',
  failingPairs: (n) =>
    n === 1
      ? '⚠ 1 par de contraste está por debajo de WCAG AA.'
      : `⚠ ${n} pares de contraste están por debajo de WCAG AA.`,
  export: 'Exportar…',
  reallyDelete: '¿Eliminar de verdad?',
  nameTaken: 'Este nombre ya existe.',
  exportTitle: 'Exportar esquema de colores',
  fileKind: 'Esquema de colores',
  unnamed: 'Esquema',
  contrast: (ratio, against, min) => `Contraste ${ratio}:1 sobre ${against} (requerido ${min}:1)`,
  copyOf: (name, n) => (n < 2 ? `${name} (copia)` : `${name} (copia ${n})`),
  nameMissing: 'Introduce un nombre.',
  nameTooLong: (max) => `Como máximo ${max === 1 ? '1 carácter' : `${max} caracteres`}.`,
  nameControl: 'El nombre contiene caracteres de control.',
  imported: 'Esquema importado',
};
