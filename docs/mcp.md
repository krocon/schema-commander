# AI Control via MCP

> **[English](mcp.md)** · [Deutsch](de/mcp.md) · [Français](fr/mcp.md) · [Español](es/mcp.md) · [Polski](pl/mcp.md) · [Русский](ru/mcp.md)

An AI assistant running on the same machine (Claude Code and others) can use Schema Commander via the
[Model Context Protocol](https://modelcontextprotocol.io): inspect schemas, run read-only queries, and **propose**
statements. **Off** by default. Prompt 048, design `prompts/done/048-mcp-ki.design.md`.

## Architecture

```
Assistant ──stdio (MCP)──▶ schema-commander-mcp ──TCP 127.0.0.1 + token──▶ App (bridge) ──▶ Backend tools
                           (sidecar next to app)                           src-tauri/src/mcp.rs
```

- The **sidecar** (`src-tauri/mcp`, crate `sc-mcp`, standard library and `serde` only) speaks MCP over stdio and
  forwards every call over the bridge to the running app. It has no database access and logs nothing.
- The **bridge** listens only while AI control is enabled, strictly on `127.0.0.1`, on an ephemeral port. The port and
  a fresh 256-bit token are written to `mcp.json` in the app's config directory, readable only by the current user
  (Unix: `0600`). When disabled: no open port, no file.
- The **tools** run in the backend (`mcp.rs`). There — and only there — are per-connection permissions enforced.

## Setup

1. Open **Schema → AI Control (MCP) …** and switch it on.
2. Choose what an assistant is allowed to do for each connection.
3. Click "Copy command for Claude Code" and run it in a terminal
   (`claude mcp add schema-commander -- <path>/schema-commander-mcp`), or copy the configuration snippet for another
   assistant.
4. "Test connection" launches the sidecar just like an assistant and queries the app through it.

During development, `pnpm mcp:dev` places the sidecar in `src-tauri/target/debug`. For release packages,
`node scripts/mcp-sidecar.mjs [target]` builds it into `src-tauri/binaries/`, and it is bundled via
`--config src-tauri/tauri.sidecar.conf.json` (as done by the release workflow).

## Per-Connection Access Levels

| Level | Permitted |
|---|---|
| off | nothing — the connection is not even listed |
| structure only | schemas, tables, columns, keys, DDL |
| read queries | plus `run_query` and `explain_query` |
| write as proposal | plus write proposals — each confirmed individually by the user |

- Any protected connection (ask-before-write or read-only) stays **off** until you assign it an explicit level; the
  default applies only to unprotected connections — and is itself "off".
- A "read-only" connection never writes, not even via proposals.
- The assistant never opens connections on its own: it can only work on connections you have already opened.

## Tools

| Tool | Level | What it does |
|---|---|---|
| `status` | – | Version and limits |
| `list_connections` | – | ID, name, kind, open state, level — no host, user, or password |
| `get_schema` | structure | Schemas or objects within a schema |
| `describe_table` | structure | Columns, keys, relations, DDL |
| `run_query` | read | **One** read-only statement, bounded |
| `explain_query` | read | Estimated execution plan, without executing |
| `write_to_tab` | structure (with connection) | Places text in a new tab — nothing runs |
| `propose_query` | read / write | Proposes a statement to the user; runs only after clicking confirm |

`tools.snapshot.json` pins the tool schemas; changing them is an explicit decision
(`UPDATE_SNAPSHOT=1 cargo test -p sc-mcp`).

## What Read-Only Means

`run_query` accepts only statements classified as read-only by the connection guard (`guard::classify`, Prompt 012) and
executes them on a dedicated session configured to be read-only **on the server** (PostgreSQL
`default_transaction_read_only`, MySQL `SET SESSION TRANSACTION READ ONLY`, SQLite `query_only`, ClickHouse
`readonly = 1`, Trino/Presto `START TRANSACTION READ ONLY` maintained by the driver; SQL Server and Oracle lack a
read-only session mode, so statements run inside a transaction that is always rolled back; on DuckDB no assistant query
is executed at all because a query could read any file on the machine). Timeout is at most 30 seconds. One statement
per call; `BEGIN`, `COMMIT`, `USE`, `SET`, and similar statements are not considered read-only.

## What Can Leave the App

- Rows per response (default 200, max 1,000), characters per response (default 100,000), characters per value (2,000).
  Any truncation is reported in the response (`truncated`, notices).
- Columns whose **name** contains `password`, `passwd`, `pwd`, `secret`, `token`, `api_key`, `private_key`,
  `credential`, or a user-configured pattern are returned as `[hidden]`. This is a name-based filter: an alias
  (`SELECT password AS x`) or expression bypasses it. To be certain, set the connection to "structure only" or give the
  assistant a dedicated database user without permissions on sensitive columns.
- "Structure only, never data": no statement from the assistant is executed, not even an execution plan (since
  estimates derive from table data).
- If a statement referencing a hidden pattern fails, only the fact that it failed is returned — error messages can echo
  row values.
- Whatever an assistant reads is sent to that assistant and therefore to its provider.

## Proposals

Write statements never run directly. `propose_query` shows the user the statement, connection, and the assistant's
reason (as plain text). Clicking "Run" opens a tab and runs the statement just like a typed query — subject to the
connection guard and recorded in the user's history. The assistant only learns whether it was accepted, the affected
row count, or the start of any error. Each proposal gets its own dialog; "Run" stays disabled briefly to prevent
accidental clicks, and after five minutes (how long the assistant waits) a proposal expires. Invisible and
bidirectional-override characters in a statement are rejected: what you see is what runs.

## Visibility

- Status bar: shows "AI connected" whenever an assistant is connected.
- Log inside the dialog: lists every call with tool, connection, statement, rows, and outcome — kept in memory only.
- "Disconnect" drops all assistants; turning MCP off closes both the port and `mcp.json`.

## Data Is Not Instructions

Text stored in a database — cell values, identifiers, comments — can masquerade as instructions to the assistant. The
app never executes anything found in data; responses and assistant instructions state explicitly that values are data.
Whether the assistant respects that is outside the app's control — which is why every write requires the user to click
confirm on a statement they can read themselves.
