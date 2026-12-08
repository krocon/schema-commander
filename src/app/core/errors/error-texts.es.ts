import type { Translation } from '../i18n/i18n';
import type { ERROR_EN } from './error-texts';

export const ERROR_ES: Translation<typeof ERROR_EN> = {
  invalid_query: 'La sentencia no es válida.',
  unsupported: 'Esto no es compatible.',
  invalid_theme: 'Este no es un esquema de colores válido.',
  too_large: 'El archivo es demasiado grande.',
  program_not_found: 'No se encuentra un programa de la base de datos en esta máquina.',
  not_found: 'No encontrado.',
  invalid_session: 'La sesión guardada no es válida.',
  unknown_result: 'Este resultado ya no existe.',
  encoding_failed:
    'La codificación del archivo no puede representar todos los caracteres del texto.',
  connection_failed: 'Error de conexión.',
  auth_failed: 'Se rechazó el inicio de sesión.',
  tls_failed: 'No se pudo establecer la conexión cifrada (TLS).',
  timeout: 'Sin respuesta dentro del tiempo permitido.',
  cancelled: 'Cancelado.',
  permission_denied: 'No tienes permiso para hacer esto.',
  confirmation_required: 'Esta sentencia requiere confirmación.',
  secret_required: 'Se requiere una contraseña.',
  host_key_unknown: 'El servidor SSH presenta una clave que aún no ha sido confirmada.',
  host_key_changed:
    'La clave del servidor SSH no coincide con la conocida. No se establece la conexión.',
  ssh_secret_required: 'El túnel SSH necesita una contraseña o la frase de paso de la clave.',
  keychain_unavailable: 'El llavero del sistema no está disponible.',
  invalid_profile: 'Los datos de la conexión están incompletos o no son válidos.',
  unknown_connection: 'Esta conexión ya no existe.',
  not_connected: 'La conexión no está abierta.',
  format_incomplete:
    'Sin formatear: el texto termina dentro de una cadena, un identificador entre comillas o un comentario.',
  format_too_deep:
    'Sin formatear: los paréntesis y bloques están anidados con demasiada profundidad.',
  format_unsafe:
    'Sin formatear: el resultado no habría sido el mismo SQL. El texto permanece sin cambios.',
  io: 'No se pudo leer o escribir el archivo.',
  backend_unavailable: 'Esto solo funciona en la aplicación de escritorio.',
  unknown: 'Error inesperado.',
};
