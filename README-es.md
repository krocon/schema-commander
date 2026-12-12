<p align="center"><img src="public/icon.svg" width="112" alt=""></p>

<h1 align="center">Schema Commander</h1>

<p align="center"><b>Un cliente SQL rápido y centrado en el teclado para macOS, Windows y Linux.</b></p>

> [English](README.md) · [Deutsch](README-de.md) · [Français](README-fr.md) · **[Español](README-es.md)** · [Polski](README-pl.md) · [Русский](README-ru.md)

---

Desarrollado con [Tauri 2](https://tauri.app), Angular 22 (sin Zone.js, Signals) y Rust. El editor SQL es
[editlicious](https://krocon.de/products/editlicious/) y las tablas utilizan [GuiExpert Table](https://gui.expert).

> Estado: **desarrollo temprano**. Las conexiones, el editor SQL, la cuadrícula de resultados y los esquemas de color
> funcionan; el árbol de esquemas, las pestañas, la edición y todo lo demás están planificados — consulta
> [`docs/feature-analysis.md`](docs/feature-analysis.md) y [`prompts/README.md`](prompts/README.md).

## Qué funciona

- Conexiones a PostgreSQL, MySQL/MariaDB, SQL Server, Oracle, ClickHouse, Trino/Presto, libSQL/Turso, Cloudflare D1,
  Firebird, BigQuery, Snowflake, Db2, DuckDB y archivos SQLite: perfiles en carpetas con etiquetas de color, contraseñas
  exclusivamente en el llavero del sistema operativo; una base de datos de demostración en memoria para probarlo al
  instante.
  Los servidores que hablan el protocolo de PostgreSQL funcionan como conexiones PostgreSQL — probado con CockroachDB,
  TimescaleDB y YugabyteDB: la app detecta quién responde y se adapta (cancelación, estado de transacción, catálogo).
  Oracle funciona sin cliente Oracle (controlador puro en Rust): conecta con host, puerto y nombre de servicio; ejecuta,
  explora, filtra, edita y busca. Los planes de ejecución, el monitor del servidor, los permisos y la edición de
  estructura aún no están disponibles para Oracle, y detener una sentencia cierra su sesión.
  DuckDB viene integrado: abre un archivo `.duckdb`, o `:memory:` para consultar archivos Parquet, CSV y JSON donde
  estén (`SELECT * FROM 'sales.parquet'`); no descarga nada ni carga extensiones por su cuenta.
  ClickHouse está orientado a lectura y análisis: ejecutar, explorar, filtrar, buscar, cancelar — a través de su interfaz
  HTTP. No ofrece edición de filas en la cuadrícula, importación de archivos ni copia de tablas (carece de transacciones
  y claves únicas).
  Trino (y Presto, que habla el mismo protocolo) igualmente: una conexión por catálogo sobre HTTP; ejecutar, explorar,
  filtrar, buscar, cancelar, en una sesión de solo lectura. Su catálogo no expone claves, por lo que no se editan filas
  en la cuadrícula; las contraseñas solo se envían sobre TLS.
  libSQL (un servidor `sqld` o una base Turso) es SQLite por red: todo lo que la app hace con un archivo SQLite salvo
  copiar el archivo como respaldo. Pega la dirección `libsql://…?authToken=…`, o deja el usuario vacío e introduce el
  token como contraseña. Una transacción abierta se mantiene viva mientras piensas; una sentencia no puede detenerse en
  el servidor.
  Cloudflare D1 se conecta mediante la API de Cloudflare (ID de cuenta, ID de base de datos, token API): ejecutar,
  explorar, filtrar y buscar con dialecto SQLite. Esa API no tiene transacciones, por lo que no se editan filas en la
  cuadrícula. Escrito según la documentación de Cloudflare y aún no probado contra una cuenta real.
  Firebird (5; controlador puro en Rust, sin biblioteca cliente): conecta con host y la ruta o alias de la base de datos;
  ejecutar, cancelar, explorar, filtrar, editar filas, buscar y transacciones. Planes, monitor del servidor, permisos,
  edición de estructura y DDL de tabla aún no están disponibles para Firebird.
  BigQuery se conecta por la API de Google con el archivo de clave de una cuenta de servicio: ejecutar, cancelar,
  explorar, filtrar y buscar; no se editan filas. Ten en cuenta el coste: una vista de tabla lee la tabla entera.
  Verificado solo frente al emulador, no contra Google.
  Snowflake se conecta mediante su API SQL con un token de acceso programático o un par de claves: ejecutar, cancelar,
  explorar, filtrar y buscar con el warehouse y rol predeterminados del usuario; no se editan filas. Escrito según la
  documentación de Snowflake y aún no probado contra una cuenta real.
  Db2 (para Linux, UNIX y Windows) usa un controlador puro en Rust sin cliente IBM: ejecutar, cancelar, explorar, filtrar
  y buscar; cada sentencia se confirma al ejecutarse y no se editan filas. Escrito a partir del código del controlador y
  la documentación de IBM, nunca probado contra un servidor real
- Pestañas de consulta, cada una con su propia conexión y resultado. Nada pregunta nunca «¿guardar?»: cada texto se
  respalda un instante después de escribir y vuelve tras un reinicio o fallo; los archivos `.sql` conservan su
  codificación
- Editor SQL con resaltado de sintaxis; <kbd>Ctrl/⌘</kbd>+<kbd>Enter</kbd> ejecuta la selección o la sentencia bajo el
  cursor, <kbd>Ctrl/⌘</kbd>+<kbd>Shift</kbd>+<kbd>Enter</kbd> todo el script — dividido según las reglas de cada motor
  (dollar quoting, `DELIMITER`, `GO`), una pestaña de resultados por sentencia y mensajes con tiempos
- Cancelar (<kbd>Ctrl/⌘</kbd>+<kbd>.</kbd>) detiene la sentencia en el servidor conservando la sesión; límite de tiempo
  opcional
- Cuadrícula de resultados con desplazamiento virtual, columnas ordenables y redimensionables
- 17 esquemas de color (dark, light, One Dark, Solarized Light, Matrix, Amber …), fijos o siguiendo al sistema — y los
  tuyos propios: editor en vivo para cada color con avisos de contraste, importación y exportación
  ([docs/es/themes.md](docs/es/themes.md))
- El editor y la cuadrícula siguen cada esquema
- Cada función es una acción: paleta de comandos (<kbd>Ctrl/⌘</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd>), mapa de teclado por
  sistema operativo y editor para tus propios atajos (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd> <kbd>Ctrl/⌘</kbd>+<kbd>S</kbd>)
- Vista dividida: dos grupos de pestañas lado a lado o apilados, cada pestaña con su conexión; el resultado debajo o al
  lado del editor, oculto o maximizado; la barra lateral muestra conexiones y esquema o el historial; modo zen
- Tablas como tablas: abre una y fíltrala con condiciones (columna, operador, valor — siempre enlazados, nunca escritos
  en el SQL), ordena haciendo clic en el encabezado, añade una condición desde la celda bajo el cursor
  (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd> <kbd>Ctrl/⌘</kbd>+<kbd>E</kbd>); el filtro de cada tabla se recuerda. Cualquier otro
  resultado se filtra y ordena en el almacén del backend sin volver a ejecutar la consulta
- Editar datos: modifica celdas de una tabla (<kbd>F2</kbd> o doble clic; NULL y valor por defecto a mano) — nada se
  envía mientras escribes. Los cambios se acumulan y resaltan en color, pueden deshacerse, previsualizarse como SQL y
  guardarse juntos en una sola transacción con <kbd>Ctrl/⌘</kbd>+<kbd>S</kbd>: todas las filas o ninguna, valores
  enlazados, y si alguien cambió una fila entretanto se informa en lugar de sobrescribirla
- También filas enteras: añadir una fila (<kbd>Ctrl/⌘</kbd>+<kbd>Shift</kbd>+<kbd>I</kbd>), duplicar filas, marcar filas
  para borrar (<kbd>Ctrl/⌘</kbd>+<kbd>⌫</kbd>), pegar un bloque de celdas desde una hoja de cálculo
  (<kbd>Ctrl/⌘</kbd>+<kbd>V</kbd> en la cuadrícula — sobre las filas bajo el cursor y continuando en filas nuevas),
  rellenar hacia abajo (<kbd>Ctrl/⌘</kbd>+<kbd>D</kbd>). Todo se escribe unido: primero borrados, luego cambios y después
  inserciones
- Una fila como formulario junto a la cuadrícula (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd> <kbd>Ctrl/⌘</kbd>+<kbd>L</kbd>): cada
  columna en una línea, filtro por nombre de columna, recorrer filas y comparar filas marcadas lado a lado destacando
  diferencias
- Resultados de un script como subpestañas con título y recuento de filas; fija un resultado para que la siguiente
  ejecución lo conserve, muévelo a su propia pestaña y compara dos resultados (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd>
  <kbd>Ctrl/⌘</kbd>+<kbd>B</kbd>; volver a ejecutar y comparar: <kbd>Ctrl/⌘</kbd>+<kbd>K</kbd>
  <kbd>Ctrl/⌘</kbd>+<kbd>Y</kbd>) por columnas clave o posición, con tolerancias — calculado en Rust incluso con millones
  de filas
- Gráficos del resultado (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd> <kbd>Ctrl/⌘</kbd>+<kbd>T</kbd>): líneas temporales, barras,
  dispersión — sugeridos a partir de los tipos de columna, agrupados y agregados, con zoom, información emergente y
  leyenda; millones de puntos se reducen en Rust sin perder picos; exportación a SVG
- Editar la estructura de una tabla en formulario — columnas, índices, claves foráneas, checks — mostrando las sentencias
  antes de ejecutar, marcando los pasos que pueden perder datos y usando una sola transacción cuando el motor lo permite;
  nueva tabla, duplicar, vaciar, eliminar; la definición de una vista o rutina se abre como sentencia de reemplazo
- Respaldo y restauración con las herramientas nativas (`pg_dump`, `pg_restore`, `psql`, `mysqldump`, `mysql`) —
  detectadas en el equipo, lanzadas sin shell, contraseña nunca en argumentos; copia directa de archivos SQLite; y
  exportación SQL simple donde no exista herramienta
- Copiar tablas de una conexión a otra, incluso entre distintos motores (PostgreSQL → MySQL, SQL Server, SQLite …): en
  streaming sin archivo intermedio, mapeo de tipos indicando cada posible pérdida antes de ejecutar y tablas en el orden
  de sus claves foráneas
- Planes de ejecución (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd> <kbd>Ctrl/⌘</kbd>+<kbd>X</kbd>) en árbol tabular para cada base de
  datos: filas estimadas y reales, tiempo propio y total, coste — resaltando operaciones costosas y estimaciones
  erróneas. «Con ejecución» corre la sentencia dentro de una transacción que se revierte
- Comparar dos esquemas (o un esquema con una instantánea guardada): qué existe solo en un lado, qué difiere, ambas
  definiciones lado a lado — y un script de migración propuesto en una pestaña, con los pasos destructivos comentados
- Diagrama ER de un esquema o de una tabla con sus vecinas: disposición automática, tablas movibles, zoom, búsqueda y
  tres niveles de detalle; el mismo contenido en listas al lado; exportación a SVG, Mermaid o DBML
- Datos de prueba: rellena una tabla con filas verosímiles — un generador por columna propuesto por tipo, clave y nombre;
  la misma semilla produce las mismas filas; respeta columnas únicas y claves foráneas; directo a la tabla como tarea, o
  como archivo CSV o script INSERT
- Control de IA mediante MCP (desactivado por defecto): un asistente en el mismo equipo lee la estructura, ejecuta
  consultas de lectura dentro de límites y propone sentencias que tú confirmas — por conexión, con registro de cada
  llamada ([docs/es/mcp.md](docs/es/mcp.md))
- Usuarios y permisos: usuarios, roles y pertenencias, qué puede hacer cada uno y mediante qué rol, matriz de tablas ×
  permisos; los cambios se recopilan, se muestran como sentencias con riesgos marcados y se ejecutan tras confirmación —
  las contraseñas nunca se muestran ni entran al historial
- Monitor del servidor: sesiones y sentencias activas, quién bloquea a quién, métricas clave; se refresca a intervalos
  regulares y permite cancelar una sentencia o terminar una sesión tras confirmar
- Búsqueda en el servidor (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd> <kbd>Ctrl/⌘</kbd>+<kbd>G</kbd>): dónde aparece un texto — en
  las filas de todas las tablas (una tras otra, con límites de coincidencias y tiempo, texto siempre enlazado) y en las
  definiciones de vistas, rutinas, triggers, checks y valores por defecto; una coincidencia abre la tabla filtrada o la
  definición
- Importar un archivo a una tabla: CSV/TSV, JSON o NDJSON (también gzip y cualquier codificación habitual), leído en
  streaming. El diálogo muestra el inicio del archivo tal como se lee, mapea columnas por nombre, propone un
  `CREATE TABLE` para tablas nuevas y escribe con valores enlazados — todo o nada, o por bloques guardando las filas
  rechazadas en un archivo de errores
- Seguir claves foráneas en una tabla: <kbd>F4</kbd> sobre `customer_id = 42` muestra el cliente (en la misma pestaña, en
  una nueva o en vista rápida con <kbd>Shift</kbd>+<kbd>F4</kbd>); <kbd>Alt</kbd>+<kbd>F7</kbd> lista las tablas que
  apuntan a la fila con recuentos. Varias filas marcadas a la vez, claves compuestas, ruta con atrás y adelante
  (<kbd>Alt</kbd>+<kbd>←/→</kbd>) y relaciones propias donde la base no define ninguna
- Resultados anchos: fijar columnas a la izquierda, ocultarlas, moverlas (arrastrando o
  <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>←/→</kbd>), ajustar anchos; la lista de columnas (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd>
  <kbd>Ctrl/⌘</kbd>+<kbd>C</kbd>) encuentra una entre 500 por nombre. La disposición se recuerda por tabla
- Buscar en el resultado (<kbd>Ctrl/⌘</kbd>+<kbd>F</kbd> en la cuadrícula): texto, palabra completa, expresión regular,
  una columna — buscado en el backend, primeros hallazgos al instante, <kbd>F3</kbd> de coincidencia en coincidencia; ir
  a fila (<kbd>Ctrl/⌘</kbd>+<kbd>G</kbd>), siguiente valor distinto (<kbd>Alt</kbd>+<kbd>↓</kbd>), siguiente NULL
- Cifras de la selección: marca celdas y la barra de estado muestra recuento, suma, media, mínimo y máximo — sumado con
  exactitud en el backend (una suma `NUMERIC(38,10)` es exacta hasta el último dígito), rango para fechas, longitudes
  para texto; un clic copia cada cifra. «Resumir la columna» (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd>
  <kbd>Ctrl/⌘</kbd>+<kbd>A</kbd>) añade los diez valores más frecuentes
- Panel de valor (<kbd>Ctrl/⌘</kbd>+<kbd>K</kbd> <kbd>Ctrl/⌘</kbd>+<kbd>V</kbd>): el valor completo de la celda bajo el
  cursor junto a la cuadrícula — texto largo, JSON y XML formateados (sin alterar un dígito), binarios en hexadecimal o
  imagen, números en hex y binario, instantes en UTC. 50 MB en una celda siguen siendo manejables; el backend copia o
  guarda el valor íntegro
- Parámetros: `WHERE customer_id = :kunde AND id IN (:ids)` pide los valores al ejecutar, los recuerda por pestaña y los
  envía enlazados — un valor nunca pasa a formar parte del texto SQL. `:name`, `${name}`, `?`, `$1` …, configurables por
  conexión; volver a ejecutar con los mismos valores mediante <kbd>Ctrl/⌘</kbd>+<kbd>Alt</kbd>+<kbd>Enter</kbd>
- Consultas guardadas: archivos `.sql` simples en la carpeta que elijas (compartibles con Git, editables en cualquier
  editor), con nombre, descripción y etiquetas en un comentario de cabecera; vista lateral con carpetas, búsqueda por
  nombre y contenido y vista previa; `q:` en «Ir a cualquier sitio». Snippets: `sel` + <kbd>Tab</kbd> se expande en una
  sentencia con marcadores navegables — un juego por motor y los tuyos propios
- Formatear SQL (<kbd>Ctrl/⌘</kbd>+<kbd>Shift</kbd>+<kbd>F</kbd>): selección, sentencia bajo el cursor o script completo
  en un único paso de deshacer; mayúsculas de palabras clave, sangría, ancho de línea, comas y `AND`/`OR` configurables
  con vista previa en vivo. Cadenas, comentarios e identificadores entrecomillados nunca se tocan — el formateador
  compara cada resultado con los tokens originales y deja el texto intacto si difieren. Además: unir en una línea,
  palabras clave a mayúsculas o minúsculas, alternar comentario de línea (<kbd>Ctrl/⌘</kbd>+<kbd>/</kbd>)
- Errores donde ocurren: el punto señalado por la base se subraya en el editor y el cursor salta allí; código, detalle y
  sugerencia del servidor aparecen aparte; la sentencia en ejecución se destaca
- Autocompletado consciente del esquema: tablas tras `FROM`, columnas de un alias tras `o.`, condición de unión desde una
  clave foránea tras `JOIN`, palabras clave y tipos de cada motor
- Ir a cualquier sitio (<kbd>Ctrl/⌘</kbd>+<kbd>P</kbd>): unas pocas letras encuentran una tabla, vista, rutina, columna,
  pestaña abierta o conexión en todos los esquemas — por iniciales de palabra (`ord_it`), con tolerancia a errores y
  ordenados por relevancia
- Detalles de objeto para cada tabla, vista, rutina, secuencia y tipo: columnas, índices, restricciones, relaciones,
  privilegios, estadísticas — y el DDL para leer, copiar o abrir en una pestaña
- Barra de menús (nativa en macOS, dibujada en la ventana en Windows y Linux) y menús contextuales en pestañas,
  resultados y conexiones — todos construidos con las mismas acciones y sus atajos vigentes
- Inglés, alemán, francés, español, polaco y ruso, con detección automática del idioma del sistema y cambio en caliente;
  diálogo de ajustes con búsqueda, restablecimiento por opción, exportación e importación
  (<kbd>Ctrl/⌘</kbd>+<kbd>,</kbd>)
- Diseño, grupos de pestañas, posiciones de cursor, esquema de color y posición de la ventana sobreviven al reinicio

## Versiones y descargas

Los paquetes para macOS, Windows y Linux están en la
[página de releases](https://github.com/krocon/schema-commander/releases). Se compilan mediante un flujo de GitHub a
partir de una etiqueta ([docs/es/release.md](docs/es/release.md)). La app de macOS está firmada con un Apple Developer
ID y notarizada por Apple. Los instaladores de Windows aún no están firmados: SmartScreen → Más información → Ejecutar
de todas formas. Cada paquete incluye `THIRD-PARTY-NOTICES.txt` con las licencias de todo lo que contiene; *Ayuda →
Acerca de Schema Commander* lo muestra junto con la versión y la compilación.

*Ayuda → Buscar actualizaciones …* consulta a GitHub por la última versión publicada y te avisa cuando existe una más
reciente (la app también comprueba al iniciar, como máximo una vez al día — un ajuste permite desactivarlo). No se envía
nada sobre ti y nada se descarga ni instala: el diálogo abre la página de descargas en tu navegador.

## Sitio web

El sitio del producto reside en [`site/`](site/README.md): páginas estáticas sin peticiones externas.
`node site/build.mjs` genera en él la tabla de atajos, los esquemas de color y el icono a partir de este repositorio.

## Desarrollo

```bash
pnpm install
pnpm tauri dev      # app con recarga en caliente (Angular en el puerto 1460)
pnpm check          # contraste, formato, lint, pruebas, build, cargo fmt/clippy/test
```

Requisitos: Node ≥ 22.22.3, pnpm 10, Rust stable ≥ 1.98.1 y los
[requisitos previos de Tauri](https://tauri.app/start/prerequisites/) de tu sistema operativo.

Reglas y estructura para colaboradores (y asistentes de IA): [`CLAUDE.md`](CLAUDE.md),
[`docs/best-practices.md`](docs/best-practices.md), [`docs/es/architecture.md`](docs/es/architecture.md).

## Documentación

- [Arquitectura](docs/es/architecture.md)
- [Colores y esquemas de color](docs/es/themes.md)
- [Control de IA mediante MCP](docs/es/mcp.md)
- [Lanzamiento y distribución](docs/es/release.md)
- [Guía para desarrolladores (`CLAUDE.md`)](CLAUDE.md)
- [Buenas prácticas](docs/best-practices.md)

## Licencia

MIT © 2026 Marc Kronberg
