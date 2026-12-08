import type { Translation } from '../../core/i18n/i18n';
import type { SNIPPET_EN } from './snippet-texts';

export const SNIPPET_PL: Translation<typeof SNIPPET_EN> = {
  title: 'Fragmenty',
  intro:
    'Wpisz prefiks w edytorze i naciśnij Tab: zamieni się w swój tekst. Tab przeskakuje od jednego symbolu zastępczego do kolejnego.',
  list: 'Fragmenty',
  builtin: 'wbudowany',
  own: 'własny',
  onlyFor: (databases) => `tylko ${databases}`,
  newSnippet: 'Nowy',
  prefix: 'Prefiks',
  prefixHint: 'Litery, cyfry, _ i -; to, co wpisujesz w edytorze.',
  description: 'Opis',
  body: 'Tekst',
  bodyHint:
    '${1:name} to symbol zastępczy, ten sam numer edytuje się jednocześnie, $0 wskazuje końcową pozycję kursora. $TABLE i $SCHEMA to bieżący wybór w drzewie schematu, $SELECTION to zaznaczony tekst, $DATE to dzisiejsza data.',
  save: 'Zapisz',
  delete: 'Usuń',
  editCopy: 'Zmień jako własny fragment',
  builtinNote:
    'Ten fragment jest dołączony do aplikacji. Własny fragment o tym samym prefiksie zastępuje go.',
  prefixInvalid: 'Prefiks składa się z 1 do 32 liter, cyfr, _ lub -.',
  prefixTaken: 'Istnieje już własny fragment o tym prefiksie.',
  bodyMissing: 'Fragment musi mieć treść.',
  tooMany: 'Brak miejsca na kolejne fragmenty.',
};
