import type { Translation } from '../../core/i18n/i18n';
import type { SNIPPET_EN } from './snippet-texts';

export const SNIPPET_ES: Translation<typeof SNIPPET_EN> = {
  title: 'Fragmentos',
  intro:
    'Escriba un prefijo en el editor y pulse Tab: se expande a su texto. Tab salta de un marcador de posición al siguiente.',
  list: 'Fragmentos',
  builtin: 'integrado',
  own: 'propio',
  onlyFor: (databases) => `solo ${databases}`,
  newSnippet: 'Nuevo',
  prefix: 'Prefijo',
  prefixHint: 'Letras, dígitos, _ y -; lo que escribe en el editor.',
  description: 'Descripción',
  body: 'Texto',
  bodyHint:
    '${1:name} es un marcador de posición, el mismo número se edita a la vez, $0 es donde termina el cursor. $TABLE y $SCHEMA son lo elegido en el árbol del esquema, $SELECTION el texto seleccionado, $DATE la fecha de hoy.',
  save: 'Guardar',
  delete: 'Eliminar',
  editCopy: 'Editar como fragmento propio',
  builtinNote:
    'Este fragmento viene con la aplicación. Un fragmento propio con el mismo prefijo lo reemplaza.',
  prefixInvalid: 'Un prefijo tiene de 1 a 32 letras, dígitos, _ o -.',
  prefixTaken: 'Ya existe un fragmento propio con este prefijo.',
  bodyMissing: 'Un fragmento necesita un texto.',
  tooMany: 'No hay espacio para más fragmentos.',
};
