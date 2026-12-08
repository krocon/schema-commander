# Kolory i motywy kolorystyczne

> [English](../themes.md) · [Deutsch](../de/themes.md) · [Français](../fr/themes.md) · [Español](../es/themes.md) · **[Polski](themes.md)** · [Русский](../ru/themes.md)

Schema Commander zawiera **17 wbudowanych motywów kolorystycznych** — bazowe **dark** i **light** oraz 15 motywów
wzorowanych na znanych motywach edytorów — a także dowolną liczbę **własnych**. Wybiera się je w galerii z podglądem
(„◐” na pasku narzędzi), a własne edytuje w edytorze motywów. Mechanika i motywy pochodzą z `log-commander` (tam Prompt
020), który wyprowadził je z `files-and-folders-tauri`. Pochodzenie i licencje pierwowzorów:
`files-and-folders-tauri/docs/themes.md` (wyłącznie wartości kolorów, bez plików z oryginałów).

## Budowa

- **`src/styles.css` jest źródłem prawdy dla dark i light** (bloki `/* @theme dark */`, `/* @theme light */`). `dark` to
  wartość bazowa na `:root`, `light` nadpisuje przez `data-theme='light'`. Każdy token koloru występuje w obu blokach
  jako sześciocyfrowa wartość szesnastkowa.
- **Wszystkie pozostałe motywy** znajdują się jako JSON w `src/app/core/theme/themes/<id>.json`
  (`{ id, name, dark, tokens }`).
- `themes/dark.json` i `themes/light.json` nie są edytowane ręcznie: `pnpm contrast --write-base` generuje je ze
  `styles.css`, a `pnpm contrast` przerywa, jeśli się rozjadą.
- **Katalog** `core/theme/tokens.ts`: każdy token z grupą, nazwą i rodzajem. Na `<html>` trafiają wyłącznie tokeny z
  katalogu o poprawnej wartości.
- **Kontrast**: `core/theme/contrast-pairs.json` (tekst 4.5:1, grafika 3:1). `pnpm contrast` sprawdza wszystkie motywy,
  podobnie jak test `builtin-themes.spec.ts`.

## Tokeny

| Grupa | Tokeny |
|---|---|
| Powierzchnie | `--bg-app`, `--bg-panel`, `--bg-raised`, `--bg-hover`, `--bg-gutter`, `--border` |
| Tekst | `--text`, `--text-dim` |
| Akcent i status | `--accent`, `--accent-text`, `--danger`, `--ok`, `--warn-fg/-bg`, `--error-fg/-bg/-edge`, `--badge-danger-fg/-bg` |
| Zaznaczenie i trafienia | `--row-selected`, `--hit-bg`, `--hit-text`, `--hit-current-bg`, `--hit-current-text` |
| SQL | `--sql-keyword`, `--sql-string`, `--sql-number`, `--sql-comment`, `--sql-ident`, `--sql-function` |
| Wyniki | `--cell-null` |
| Rozdzielacze | `--splitter-bg`, `--splitter-grip`, `--splitter-hover-bg` |
| Połączenia | `--conn-1` … `--conn-8` (znacznik koloru połączenia; klasa `conn-N` ustawia `--conn`) |
| Wykresy | `--chart-1` … `--chart-8`, `--chart-grid` |
| Typografia | `--font-ui`, `--font-mono` |

Tokeny zostały przemianowane względem `log-commander` (usunięto kolory poziomów, linijki i osi czasu); same wartości w
motywach pozostały identyczne.

## Wybór i zastosowanie

Ustawienie `themeSelection` = `{ mode: 'system' | 'fixed', theme, light, dark }`. Tryb „Zgodnie z systemem” pozwala
wskazać osobny motyw jasny i ciemny. `ThemeService` ustawia `data-theme`, `color-scheme` oraz nadpisane tokeny inline na
`<html>`, a przez komendę `set_window_chrome` aktualizuje tło i wygląd ramki okna. Okno startuje ukryte i pojawia się
dopiero z pierwszym nałożonym motywem (bez mignięcia), najpóźniej po 1 s.

## Własne motywy (Prompt 001)

- **Tworzenie**: w galerii „Nowy z wybranego …” (kopia dowolnego motywu) albo „Importuj …”. Wbudowanych motywów nie
  można zmieniać.
- **Edytor motywów** (`features/themes/theme-editor.ts`, prawy panel boczny): nazwa, jasność, każdy token z wyborem
  koloru i polem tekstowym (`#hex`, `rgb()`, `hsl()`, `var(--token)`; nazwy czcionek dla typografii) oraz ↺ przywracające
  wartość bazową. Każda zmiana od razu pojawia się w oknie; „Anuluj” przywraca poprzedni stan.
- **Kontrast**: przy każdym tokenie najsłabsza z jego par w `contrast-pairs.json`, oznaczona „⚠” poniżej progu; na dole
  liczba par poniżej WCAG AA. To wskazówka — mimo ostrzeżenia można zapisać.
- **Zapisywane** są tylko wartości różniące się od `dark` lub `light`, w pliku **`themes.json`** w katalogu konfiguracji
  aplikacji (Rust `src-tauri/src/themes.rs`, komendy `load_themes`, `save_themes`). Limity: 50 motywów, 300 tokenów,
  256 KiB; identyfikatory zaczynają się od `user-` i nigdy nie mogą przesłonić wbudowanego motywu. Uszkodzony plik jest
  odkładany jako `themes.json.broken`, a aplikacja startuje z wbudowanymi.
- **Eksport / Import**: jeden plik na motyw (`{ id, name, dark, tokens }`, `*.theme.json`), ścieżka wyłącznie z natywnego
  okna dialogowego. Przy imporcie przechodzą tylko tokeny katalogu z poprawną wartością; edytor wymienia, co odrzucono.
  Gdy brakuje `dark`, decyduje jasność `--bg-app`.
- **Podwójna weryfikacja**: Rust sprawdza strukturę, limity i bezpieczne wartości (bez `url(`, bez `; { } < > \ @`), a
  frontend dodatkowo waliduje wobec katalogu (`sanitizeTokens`, `tokenValueOk`). Tylko to, co przejdzie oba testy, trafia
  na `<html>`.
- **Start**: ustawienia i własne motywy są wczytywane przed wyświetleniem okna.

## Tabela i edytor

- **GuiExpert Table**: `src/styles/ge-table-theme.css` mapuje zmienne `--ge-table-*` na nasze tokeny.
- **editlicious** działa z `scheme="none"` i pobiera **każdy** kolor z naszych tokenów:
  `features/editor/editor-colors.ts` (`EDITOR_COLORS`) nakładany jest jako styl inline na elemencie (zmienne edytora
  działają tylko tam) i odwołuje się do tokenów na `<html>`. Dzięki temu edytor natychmiast podąża za każdym wbudowanym
  i własnym motywem. Zaznaczenie i podświetlenia wyszukiwania są mieszane półprzezroczyście, ponieważ edytor nie zmienia
  koloru tekstu nad nimi. `color-scheme` elementu podąża za jasnością motywu. Test sprawdza, że po lewej stronie są
  wyłącznie udokumentowane zmienne pakietu, a po prawej wyłącznie tokeny katalogu.
- Wysokości wierszy tabeli: `HEADER_ROW_HEIGHT`/`BODY_ROW_HEIGHT` w `features/results/result-model.ts`; wysokość linii
  tekstu w `ge-table-theme.css` musi do nich pasować.

## Nadal otwarte

Skrót i pozycja menu dla galerii (Prompty 002, 018), tłumaczenie tekstów (017), import motywów z innych narzędzi
(VS Code, files-and-folders).
