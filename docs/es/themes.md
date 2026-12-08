# Colores y esquemas de color

> [English](../themes.md) · [Deutsch](../de/themes.md) · [Français](../fr/themes.md) · **[Español](themes.md)** · [Polski](../pl/themes.md) · [Русский](../ru/themes.md)

Schema Commander incluye **17 esquemas de color integrados** — las bases **dark** y **light** más 15 esquemas inspirados
en temas de editor conocidos — y tantos esquemas **propios** como quieras. Se eligen en una galería con vistas previas
(«◐» en la barra de herramientas) y los propios se editan en el editor de esquemas. La mecánica y los esquemas provienen
de `log-commander` (Prompt 020), que a su vez los derivó de `files-and-folders-tauri`. Origen y licencias de las
inspiraciones: `files-and-folders-tauri/docs/themes.md` (solo valores de color, ningún archivo original).

## Estructura

- **`src/styles.css` es la fuente para dark y light** (bloques `/* @theme dark */`, `/* @theme light */`). `dark` es el
  valor base en `:root`, y `light` sobrescribe mediante `data-theme='light'`. Cada token de color aparece en ambos
  bloques como valor hexadecimal de seis dígitos.
- **Todos los demás esquemas** viven como JSON en `src/app/core/theme/themes/<id>.json` (`{ id, name, dark, tokens }`).
- `themes/dark.json` y `themes/light.json` no se editan a mano: `pnpm contrast --write-base` los genera desde
  `styles.css`, y `pnpm contrast` falla si divergen.
- **Catálogo** `core/theme/tokens.ts`: cada token con grupo, nombre y tipo. Solo los tokens del catálogo con un valor
  válido llegan a `<html>`.
- **Contraste**: `core/theme/contrast-pairs.json` (texto 4.5:1, gráficos 3:1). `pnpm contrast` verifica todos los
  esquemas, y la prueba `builtin-themes.spec.ts` hace lo mismo.

## Tokens

| Grupo | Tokens |
|---|---|
| Superficies | `--bg-app`, `--bg-panel`, `--bg-raised`, `--bg-hover`, `--bg-gutter`, `--border` |
| Texto | `--text`, `--text-dim` |
| Acento y estado | `--accent`, `--accent-text`, `--danger`, `--ok`, `--warn-fg/-bg`, `--error-fg/-bg/-edge`, `--badge-danger-fg/-bg` |
| Selección y hallazgos | `--row-selected`, `--hit-bg`, `--hit-text`, `--hit-current-bg`, `--hit-current-text` |
| SQL | `--sql-keyword`, `--sql-string`, `--sql-number`, `--sql-comment`, `--sql-ident`, `--sql-function` |
| Resultados | `--cell-null` |
| Separadores | `--splitter-bg`, `--splitter-grip`, `--splitter-hover-bg` |
| Conexiones | `--conn-1` … `--conn-8` (etiqueta de color de una conexión; la clase `conn-N` define `--conn`) |
| Gráficos | `--chart-1` … `--chart-8`, `--chart-grid` |
| Tipografía | `--font-ui`, `--font-mono` |

Los tokens se renombraron a partir de los de `log-commander` (desaparecieron los colores de nivel, regla y línea de
tiempo); los valores de los esquemas son idénticos.

## Selección y aplicación

Ajuste `themeSelection` = `{ mode: 'system' | 'fixed', theme, light, dark }`. «Seguir al sistema» utiliza un esquema
claro y otro oscuro elegibles. `ThemeService` aplica `data-theme`, `color-scheme` y los tokens que difieren en línea
sobre `<html>`, y actualiza el fondo y la apariencia del marco de la ventana mediante el comando `set_window_chrome`. La
ventana arranca oculta y se muestra con el primer esquema ya aplicado (sin destello), a más tardar tras 1 s.

## Esquemas propios (Prompt 001)

- **Crear**: en la galería, «Nuevo a partir del seleccionado …» (copia de cualquier esquema) o «Importar …». Los
  esquemas integrados no son editables.
- **Editor de esquemas** (`features/themes/theme-editor.ts`, panel lateral derecho): nombre, claridad, cada token con
  selector de color y campo de texto (`#hex`, `rgb()`, `hsl()`, `var(--token)`; nombres de fuente para tipografía), y ↺
  restablece al valor base. Cada cambio se ve al instante en la ventana; «Cancelar» restaura el estado previo.
- **Contraste**: para cada token, el par más débil de `contrast-pairs.json`, marcado con «⚠» por debajo del objetivo;
  abajo figura el número de pares por debajo de WCAG AA. Es orientativo — se puede guardar igualmente.
- **Almacenamiento**: solo se guarda lo que difiere de `dark` o `light` en **`themes.json`** dentro de la carpeta de
  configuración de la app (Rust `src-tauri/src/themes.rs`, comandos `load_themes`, `save_themes`). Límites: 50
  esquemas, 300 tokens, 256 KiB; los IDs empiezan por `user-` y nunca ocultan un esquema integrado. Un archivo dañado
  se aparta como `themes.json.broken` y la app arranca con los integrados.
- **Exportar / Importar**: un archivo por esquema (`{ id, name, dark, tokens }`, `*.theme.json`), ruta solo desde el
  diálogo nativo. Al importar sobreviven únicamente los tokens del catálogo con valor válido; el editor indica qué se
  descartó. Si falta `dark`, decide la luminosidad de `--bg-app`.
- **Doble validación**: Rust comprueba forma, límites y valores inofensivos (sin `url(` ni `; { } < > \ @`), y el
  frontend valida además contra el catálogo (`sanitizeTokens`, `tokenValueOk`). Solo lo que supera ambos controles llega
  a `<html>`.
- **Inicio**: ajustes y esquemas propios se cargan antes de que aparezca la ventana.

## Tabla y editor

- **GuiExpert Table**: `src/styles/ge-table-theme.css` asigna `--ge-table-*` a nuestros tokens.
- **editlicious** se ejecuta con `scheme="none"` y obtiene **cada** color de nuestros tokens:
  `features/editor/editor-colors.ts` (`EDITOR_COLORS`) se aplica como estilo en línea en el elemento (las variables del
  editor solo actúan ahí) y se resuelve frente a los tokens en `<html>`. Así el editor sigue de inmediato cualquier
  esquema integrado o propio. Selección y coincidencias de búsqueda se mezclan de forma translúcida porque el editor no
  cambia el color del texto encima. `color-scheme` en el elemento sigue la claridad del esquema. Una prueba comprueba
  que a la izquierda solo haya variables documentadas del paquete y a la derecha solo tokens del catálogo.
- Alturas de fila de la tabla: `HEADER_ROW_HEIGHT`/`BODY_ROW_HEIGHT` en `features/results/result-model.ts`; la altura
  de línea del texto en `ge-table-theme.css` debe coincidir.

## Aún pendiente

Atajo y entrada de menú para la galería (Prompts 002, 018), traducción de textos (017), importación de esquemas de otras
herramientas (VS Code, files-and-folders).
