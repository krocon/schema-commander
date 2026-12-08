# Control de IA mediante MCP

> [English](../mcp.md) · [Deutsch](../de/mcp.md) · [Français](../fr/mcp.md) · **[Español](mcp.md)** · [Polski](../pl/mcp.md) · [Русский](../ru/mcp.md)

Un asistente de IA en el mismo equipo (Claude Code y otros) puede utilizar Schema Commander mediante el
[Model Context Protocol](https://modelcontextprotocol.io): inspeccionar la estructura, ejecutar consultas de solo
lectura y **proponer** sentencias. **Desactivado** por defecto. Prompt 048, diseño
`prompts/done/048-mcp-ki.design.md`.

## Arquitectura

```
Asistente ──stdio (MCP)──▶ schema-commander-mcp ──TCP 127.0.0.1 + token──▶ App (puente) ──▶ Herramientas en backend
                           (sidecar junto a la app)                         src-tauri/src/mcp.rs
```

- El **sidecar** (`src-tauri/mcp`, crate `sc-mcp`, solo biblioteca estándar y `serde`) habla MCP por stdio y reenvía
  cada llamada por el puente a la aplicación en marcha. No conoce ninguna base de datos ni escribe registros.
- El **puente** solo escucha mientras el control de IA está activado, únicamente en `127.0.0.1` y en un puerto
  aleatorio. El puerto y un token nuevo de 256 bits se guardan en `mcp.json` dentro de la carpeta de configuración de la
  app, legible solo por el usuario (Unix: `0600`). Desactivado: sin puerto ni archivo.
- Las **herramientas** se ejecutan en el backend (`mcp.rs`). Allí — y únicamente allí — se decide qué permite cada
  conexión.

## Configuración

1. Menú **Esquema → Control de IA (MCP) …**, activar.
2. Definir por conexión qué puede hacer un asistente.
3. «Copiar comando para Claude Code» y ejecutarlo en el terminal
   (`claude mcp add schema-commander -- <ruta>/schema-commander-mcp`), o copiar la entrada de configuración para otro
   asistente.
4. «Probar conexión» arranca el sidecar como lo haría un asistente y consulta a la app a través de él.

En desarrollo, `pnpm mcp:dev` deja el sidecar en `src-tauri/target/debug`. Para un paquete,
`node scripts/mcp-sidecar.mjs [destino]` lo compila en `src-tauri/binaries/` y se empaqueta con
`--config src-tauri/tauri.sidecar.conf.json` (tal como hace el flujo de lanzamiento).

## Permisos por conexión

| Nivel | Permitido |
|---|---|
| desactivado | nada — la conexión ni siquiera aparece en la lista |
| solo estructura | esquemas, tablas, columnas, claves, DDL |
| consultas de lectura | además `run_query` y `explain_query` |
| escritura como propuesta | además propuestas de escritura — cada una confirmada individualmente por el usuario |

- Cualquier conexión protegida (confirmación o solo lectura) permanece **desactivada** hasta que el usuario le asigne un
  nivel propio; el valor predeterminado solo aplica a conexiones sin protección — y es a su vez «desactivado».
- Una conexión «solo lectura» nunca escribe, ni siquiera mediante propuesta.
- El asistente no abre conexiones por sí solo: únicamente trabaja sobre las que ya hayas abierto.

## Herramientas

| Herramienta | Nivel | Qué hace |
|---|---|---|
| `status` | – | Versión y límites |
| `list_connections` | – | ID, nombre, tipo, abierta, nivel — sin host, usuario ni contraseña |
| `get_schema` | estructura | Esquemas u objetos de un esquema |
| `describe_table` | estructura | Columnas, claves, relaciones, DDL |
| `run_query` | lectura | **Una** sentencia de solo lectura, acotada |
| `explain_query` | lectura | Plan estimado, sin ejecución |
| `write_to_tab` | estructura (con conexión) | Coloca texto en una nueva pestaña — no ejecuta nada |
| `propose_query` | lectura / escritura | Propone una sentencia al usuario; solo se ejecuta tras hacer clic |

`tools.snapshot.json` fija las descripciones; cualquier cambio es una decisión explícita
(`UPDATE_SNAPSHOT=1 cargo test -p sc-mcp`).

## Qué significa «solo lectura»

`run_query` solo acepta lo que la guardia (`guard::classify`, Prompt 012) clasifica como lectura y lo ejecuta en una
sesión dedicada que **en el servidor** es de solo lectura (PostgreSQL `default_transaction_read_only`, MySQL
`SET SESSION TRANSACTION READ ONLY`, SQLite `query_only`, ClickHouse `readonly = 1`, Trino/Presto
`START TRANSACTION READ ONLY` mantenida por el driver; SQL Server y Oracle carecen de ese modo, por lo que la sentencia
corre dentro de una transacción que siempre se revierte; en DuckDB no se ejecuta ninguna consulta del asistente porque
podría leer cualquier archivo del equipo). Máximo 30 segundos. Una sentencia por llamada; `BEGIN`, `COMMIT`, `USE`,
`SET` y similares no se consideran de solo lectura.

## Qué puede salir de la aplicación

- Filas por respuesta (200 por defecto, máximo 1 000), caracteres por respuesta (100 000 por defecto), caracteres por
  valor (2 000). Cualquier recorte se informa en la respuesta (`truncated`, avisos).
- Las columnas cuyo **nombre** contiene `password`, `passwd`, `pwd`, `secret`, `token`, `api_key`, `private_key`,
  `credential` o un patrón configurado por el usuario se devuelven como `[hidden]`. Es un filtro por nombre: un alias
  (`SELECT password AS x`) o una expresión lo sortea. Para estar seguro, configura la conexión en «solo estructura» o
  crea un usuario de base de datos específico para el asistente sin permisos sobre esas columnas.
- «Solo estructura, nunca datos»: no se ejecuta ninguna sentencia del asistente, ni siquiera un plan de ejecución (sus
  estimaciones proceden de los datos).
- Si falla una sentencia que menciona un patrón oculto, solo se informa del fallo — un mensaje de error podría citar
  valores.
- Todo lo que lee un asistente se envía a dicho asistente y, por tanto, a su proveedor.

## Propuestas

Lo que escribe nunca se ejecuta directamente. `propose_query` muestra al usuario la sentencia, la conexión y la
justificación del asistente (como texto). «Ejecutar» abre una pestaña y corre la sentencia igual que una escrita a mano
— pasando por la guardia de la conexión y quedando en el historial. El asistente solo sabe si se aceptó o no, las filas
afectadas o el principio del error. Cada propuesta tiene su propio diálogo; «Ejecutar» permanece deshabilitado un
instante y, pasados cinco minutos (tiempo que espera el asistente), la propuesta caduca. La app rechaza caracteres
invisibles o de cambio de dirección: lo que lees es exactamente lo que se ejecuta.

## Visibilidad

- Barra de estado: muestra «IA conectada» mientras haya un asistente conectado.
- Registro en el diálogo: cada llamada con herramienta, conexión, sentencia, filas y resultado — solo en memoria.
- «Desconectar» corta todos los asistentes; desactivar MCP cierra el puerto y elimina `mcp.json`.

## Los datos no son instrucciones

El texto guardado en una base de datos — valores, nombres, comentarios — puede hacerse pasar por una instrucción para el
asistente. La app nunca ejecuta nada procedente de los datos; las respuestas y las indicaciones del asistente le
recuerdan que los valores son datos. Que lo respete no depende de la app: por eso cualquier escritura requiere el clic
del usuario sobre una sentencia que puede leer él mismo.
