import type { Translation } from '../../core/i18n/i18n';
import type { SNIPPET_EN } from './snippet-texts';

export const SNIPPET_FR: Translation<typeof SNIPPET_EN> = {
  title: 'Extraits',
  intro:
    'Saisissez un préfixe dans l’éditeur et appuyez sur Tab : il est remplacé par son texte. Tab passe d’un espace réservé au suivant.',
  list: 'Extraits',
  builtin: 'intégré',
  own: 'personnel',
  onlyFor: (databases) => `uniquement ${databases}`,
  newSnippet: 'Nouveau',
  prefix: 'Préfixe',
  prefixHint: 'Lettres, chiffres, _ et - ; ce que vous saisissez dans l’éditeur.',
  description: 'Description',
  body: 'Texte',
  bodyHint:
    '${1:name} est un espace réservé, le même numéro se saisit ensemble, $0 est la position finale du curseur. $TABLE et $SCHEMA correspondent à la sélection dans l’arborescence du schéma, $SELECTION au texte sélectionné, $DATE à la date du jour.',
  save: 'Enregistrer',
  delete: 'Supprimer',
  editCopy: 'Modifier comme extrait personnel',
  builtinNote:
    'Cet extrait est fourni avec l’application. Un extrait personnel portant le même préfixe le remplace.',
  prefixInvalid: 'Un préfixe comporte de 1 à 32 lettres, chiffres, _ ou -.',
  prefixTaken: 'Il existe déjà un extrait personnel avec ce préfixe.',
  bodyMissing: 'Un extrait doit avoir un texte.',
  tooMany: 'Il n’y a plus de place pour d’autres extraits.',
};
