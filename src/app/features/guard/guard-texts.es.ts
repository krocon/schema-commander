import type { Translation } from '../../core/i18n/i18n';
import type { GUARD_EN } from './guard-texts';

export const GUARD_ES: Translation<typeof GUARD_EN> = {
  classes: {
    read: 'lee',
    write: 'modifica datos',
    ddl: 'modifica el esquema',
    dangerous: 'destruye datos o concede permisos',
  },
  protections: {
    free: 'libre',
    ask: 'preguntar',
    readonly: 'solo lectura',
  },
  titleDangerous: (n) =>
    n === 1
      ? 'Esta sentencia destruye datos o cambia permisos'
      : `${n} sentencias destruyen datos o cambian permisos`,
  titleChanging: (n) =>
    n === 1
      ? 'Esta sentencia modifica la base de datos'
      : `${n} sentencias modifican la base de datos`,
  badgeReadonly: 'solo lectura',
  badgeProtected: 'protegida',
  others: (total) =>
    `La ejecución tiene ${total} ${total === 1 ? 'sentencia' : 'sentencias'}; las demás se ejecutan sin preguntar.`,
  typeName: 'Para confirmar, escribe el nombre de la conexión:',
  run: 'Ejecutar',
};
