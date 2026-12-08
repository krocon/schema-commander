import type { Translation } from '../../core/i18n/i18n';
import type { THEME_PICKER_EN } from './theme-picker-texts';

export const THEME_PICKER_FR: Translation<typeof THEME_PICKER_EN> = {
  title: 'Schéma de couleurs',
  filter: 'Filtre',
  filterPlaceholder: 'Nom, « clair » ou « sombre »',
  count: (shown, total) =>
    `${shown} sur ${total === 0 || total === 1 ? `${total} schéma` : `${total} schémas`}`,
  schemes: 'Schémas de couleurs',
  followSystem: 'Suivre le système',
  own: 'Personnels',
  dark: 'Sombre',
  light: 'Clair',
  darkKind: 'sombre',
  lightKind: 'clair',
  none: 'Aucun schéma ne correspond au filtre.',
  ownNotice: (notice) => `Schémas personnels : ${notice}`,
  newFromChosen: 'Nouveau à partir de la sélection…',
  newFromChosenHint: 'Crée une copie du schéma sélectionné et l’ouvre pour modification',
  edit: 'Modifier…',
  editHint: 'Seuls vos propres schémas peuvent être modifiés',
  import: 'Importer…',
  hint: 'Les flèches affichent un schéma immédiatement, Entrée le conserve, Échap revient en arrière.',
  importTitle: 'Importer un schéma de couleurs',
  fileKind: 'Schéma de couleurs',
  notAScheme: 'Le fichier n’est pas un schéma de couleurs.',
};
