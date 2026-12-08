# Colours and Colour Schemes

> **[English](themes.md)** · [Deutsch](de/themes.md) · [Français](fr/themes.md) · [Español](es/themes.md) · [Polski](pl/themes.md) · [Русский](ru/themes.md)

Schema Commander ships with **17 built-in colour schemes** — the **dark** and **light** base themes plus 15 schemes
inspired by well-known editor themes — and any number of **custom** schemes. Pick them in a preview gallery ("◐" in the
toolbar) and edit custom ones in the theme editor. The mechanics and schemes come from `log-commander` (Prompt 020
there), derived from `files-and-folders-tauri`. Origins and licences of the inspirations:
`files-and-folders-tauri/docs/themes.md` (colour values only, no files from the originals).

## Structure

- **`src/styles.css` is the source of truth for dark and light** (`/* @theme dark */`, `/* @theme light */` blocks).
  `dark` is the default on `:root`; `light` overrides via `data-theme='light'`. Every colour token in both blocks is a
  six-digit hex value.
- **All other schemes** live as JSON files in `src/app/core/theme/themes/<id>.json` (`{ id, name, dark, tokens }`).
- `themes/dark.json` and `themes/light.json` are not maintained by hand: `pnpm contrast --write-base` generates them
  from `styles.css`, and `pnpm contrast` fails if they drift.
- **Token catalog** `core/theme/tokens.ts`: every token with its group, name, and kind. Only catalog tokens with valid
  values ever reach `<html>`.
- **Contrast**: `core/theme/contrast-pairs.json` (text 4.5:1, graphics 3:1). `pnpm contrast` checks every scheme, and
  `builtin-themes.spec.ts` verifies the same.

## Tokens

| Group | Tokens |
|---|---|
| Surfaces | `--bg-app`, `--bg-panel`, `--bg-raised`, `--bg-hover`, `--bg-gutter`, `--border` |
| Text | `--text`, `--text-dim` |
| Accent and status | `--accent`, `--accent-text`, `--danger`, `--ok`, `--warn-fg/-bg`, `--error-fg/-bg/-edge`, `--badge-danger-fg/-bg` |
| Selection and matches | `--row-selected`, `--hit-bg`, `--hit-text`, `--hit-current-bg`, `--hit-current-text` |
| SQL | `--sql-keyword`, `--sql-string`, `--sql-number`, `--sql-comment`, `--sql-ident`, `--sql-function` |
| Results | `--cell-null` |
| Splitters | `--splitter-bg`, `--splitter-grip`, `--splitter-hover-bg` |
| Connections | `--conn-1` … `--conn-8` (connection colour tag; class `conn-N` sets `--conn`) |
| Charts | `--chart-1` … `--chart-8`, `--chart-grid` |
| Typography | `--font-ui`, `--font-mono` |

Tokens were renamed from those in `log-commander` (level, ruler, and timeline colours were removed); the scheme values
themselves are identical.

## Selection and Application

Setting `themeSelection` = `{ mode: 'system' | 'fixed', theme, light, dark }`. "Follow system" selects a configurable
light scheme and dark scheme. `ThemeService` sets `data-theme`, `color-scheme`, and any overriding tokens inline on
`<html>`, and updates the native window background and appearance via the `set_window_chrome` command. The window starts
hidden and is shown once the first theme is applied (no flash), after at most 1 s.

## Custom Schemes (Prompt 001)

- **Creating**: in the gallery, choose "New from selected …" (copies any scheme) or "Import …". Built-in schemes cannot
  be modified.
- **Theme editor** (`features/themes/theme-editor.ts`, right side panel): name, dark/light base, every token with colour
  picker and text field (`#hex`, `rgb()`, `hsl()`, `var(--token)`; font names for typography), and ↺ to reset to base.
  Every edit previews live in the window; "Cancel" restores the previous state.
- **Contrast**: for each token, shows the weakest of its pairs from `contrast-pairs.json`, flagged with "⚠" when below
  target; the footer shows the count of pairs below WCAG AA. It is advisory — you can still save.
- **Persistence**: only values differing from `dark` or `light` are saved in **`themes.json`** inside the app's config
  directory (Rust `src-tauri/src/themes.rs`, commands `load_themes`, `save_themes`). Limits: 50 schemes, 300 tokens,
  256 KiB; IDs start with `user-` and can never shadow a built-in scheme. A corrupt file is moved aside as
  `themes.json.broken` and the app starts with built-in schemes.
- **Export / Import**: one file per scheme (`{ id, name, dark, tokens }`, `*.theme.json`), paths exclusively from the
  native file dialog. On import, only catalog tokens with valid values survive; the editor reports anything discarded.
  If `dark` is omitted, the luminance of `--bg-app` decides.
- **Double validation**: Rust checks structure, limits, and safe values (no `url(`, no `; { } < > \ @`), while the
  frontend additionally validates against the token catalog (`sanitizeTokens`, `tokenValueOk`). Only values passing both
  checks reach `<html>`.
- **Startup**: settings and custom schemes are loaded before the window becomes visible.

## Table and Editor

- **GuiExpert Table**: `src/styles/ge-table-theme.css` maps `--ge-table-*` variables onto our tokens.
- **editlicious** runs with `scheme="none"` and gets **every** colour from our tokens:
  `features/editor/editor-colors.ts` (`EDITOR_COLORS`) is applied as inline style on the element (the editor's CSS
  variables only apply there) and resolves against the tokens on `<html>`. The editor therefore follows every built-in
  and custom scheme immediately. Selection and search highlights are blended translucently because the editor does not
  recolour text over them. `color-scheme` on the element tracks the scheme's lightness. A spec verifies that the left
  side only uses documented package variables and the right side only references catalog tokens.
- Table row heights: `HEADER_ROW_HEIGHT`/`BODY_ROW_HEIGHT` in `features/results/result-model.ts`; text line height in
  `ge-table-theme.css` must stay in sync with them.

## Still Open

Shortcut and menu item for the gallery (Prompts 002, 018), text localization (017), importing schemes from other tools
(VS Code, files-and-folders).
