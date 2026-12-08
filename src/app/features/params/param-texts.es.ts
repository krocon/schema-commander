import type { Translation } from '../../core/i18n/i18n';
import type { PARAM_EN } from './param-texts';

export const PARAM_ES: Translation<typeof PARAM_EN> = {
  title: 'Parámetros',
  intro:
    'Los valores se envían a la base de datos por separado de la sentencia; nunca pasan a formar parte de su texto.',
  value: (name) => `Valor de ${name}`,
  type: (name) => `Tipo de ${name}`,
  listHint: 'Una entrada por línea, o separadas por comas.',
  run: 'Ejecutar',
  types: {
    auto: 'Automático',
    text: 'Texto',
    number: 'Número',
    date: 'Fecha',
    bool: 'Sí / no',
    list: 'Lista',
    null: 'NULL',
  },
  reads: {
    text: 'texto',
    int: 'número entero',
    decimal: 'número',
    bool: 'sí / no',
    date: 'fecha',
    datetime: 'fecha y hora',
    null: 'NULL',
    list: (n) => (n === 1 ? '1 entrada' : `${n} entradas`),
  },
  problems: {
    missing: (name) => `${name} no tiene valor.`,
    number: (name) => `${name} no es un número (como 42 o 3.14).`,
    date: (name) => `${name} no es una fecha (como 2026-11-11 o 11.11.2026, con hora 12:30).`,
    bool: (name) => `${name} no es ni sí ni no (true, false, 1, 0).`,
  },
  forms: 'Qué cuenta como parámetro en esta conexión',
  formsReset: 'Predeterminados',
  none: 'Con estas formas, la sentencia no tiene parámetros. «Ejecutar» la lanza tal como está escrita.',
  noValues: 'Todavía no hay valores con los que volver a ejecutar.',
  notBound: (name) => `No ejecutado: ${name} no tiene un valor utilizable.`,
  with: (values) => `con ${values}`,
};
