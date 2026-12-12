/*
 * Schema Commander – product site client-side i18n (en, de, fr, es, pl, ru).
 * Zero external requests, zero innerHTML/outerHTML/insertAdjacentHTML (100% DOM-safe).
 */
(() => {
  'use strict';

  const STORAGE_KEY = 'schema-commander-site-lang';
  const SUPPORTED = ['en', 'de', 'fr', 'es', 'pl', 'ru'];
  const INTERNAL_PAGE_RE =
    /^(?:index|features|databases|ai|keyboard)\.html(?:#[a-zA-Z0-9._-]+)?$/;

  const TRANSLATIONS = {};
  const KEYMAP_GROUPS = {};
  const KEYMAP_LABELS = {};

  TRANSLATIONS.en = {
    // Page metadata
    'meta.index.title':
      'Schema Commander – a keyboard-driven SQL client for macOS, Windows and Linux',
    'meta.index.description':
      'Schema Commander is a fast, keyboard-driven SQL client for PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, ClickHouse, DuckDB and SQLite: editor with completion, results that stay in Rust, editing with a preview, plans, ER diagrams, AI control. Free and open source (MIT).',
    'meta.index.ogTitle': 'Schema Commander – query, read, change, commit',
    'meta.index.ogDescription':
      'A keyboard-driven SQL client for macOS, Windows and Linux. PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, ClickHouse, DuckDB, SQLite. Free and open source.',
    'meta.features.title': 'Features – Schema Commander',
    'meta.features.description':
      'Everything Schema Commander does: writing SQL with completion and formatting, reading large results, editing data with a preview, plans, diagrams and schema compare, backup, import, monitor and rights.',
    'meta.features.ogTitle': 'Features – Schema Commander',
    'meta.features.ogDescription':
      'Writing SQL with completion and formatting, reading large results, editing data with a preview, execution plans, ER diagrams, schema compare, backup, monitor and rights.',
    'meta.databases.title': 'Databases and connections – Schema Commander',
    'meta.databases.description':
      'Schema Commander connects to PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, ClickHouse, Trino, Firebird, BigQuery, Snowflake, Db2, DuckDB and SQLite, also CockroachDB, TimescaleDB, YugabyteDB, libSQL/Turso and Cloudflare D1: profiles, keychain, SSH tunnels, TLS, import from other tools, and protection for production.',
    'meta.databases.ogTitle': 'Databases and connections – Schema Commander',
    'meta.databases.ogDescription':
      'Nineteen database kinds, profiles in folders, keychain storage, SSH tunnels, TLS, connection import and production protection.',
    'meta.ai.title': 'AI control over MCP – Schema Commander',
    'meta.ai.description':
      'An AI assistant on the same computer can use Schema Commander over the Model Context Protocol: read the structure, run reading queries within limits, propose statements you confirm. Eight tools, four levels per connection, off by default.',
    'meta.ai.ogTitle': 'AI control over MCP – Schema Commander',
    'meta.ai.ogDescription':
      'Eight MCP tools, four access levels per connection, read-only enforcement and confirmation for every write. Off by default.',
    'meta.keyboard.title': 'Keyboard and questions – Schema Commander',
    'meta.keyboard.description':
      'All default keyboard shortcuts of Schema Commander for macOS, Windows and Linux, and answers to common questions.',
    'meta.keyboard.ogTitle': 'Keyboard and questions – Schema Commander',
    'meta.keyboard.ogDescription':
      'All default keyboard shortcuts of Schema Commander for macOS, Windows and Linux, plus answers to common questions.',

    // Common UI
    'common.skip': 'Skip to the content',
    'common.navAria': 'Pages',
    'common.navFeatures': 'Features',
    'common.navDatabases': 'Databases',
    'common.navAi': 'AI control',
    'common.navKeyboard': 'Keyboard',
    'common.navDownload': 'Download',
    'common.langLabel': 'Language',
    'common.allFeatures': 'All features',
    'common.ctaHeading': 'Run it.',
    'common.ctaDownloadGh': 'Download from GitHub',
    'common.ctaNote':
      'Free and open source under the MIT license. The macOS app is signed and notarized; the Windows installers are not signed yet.',
    'common.footerGithub': 'Source on GitHub',
    'common.footerIssues': 'Report a problem',
    'common.footerLicense': 'MIT license',
    'common.footerImprint': 'Imprint and privacy (krocon.de)',
    'common.footerPrivacy':
      '© Marc Kronberg. This page sets no cookies and loads nothing from other servers.',
    'common.chatAria': 'Example conversation',
    'common.schemeDark': 'Dark',
    'common.schemeLight': 'Light',
    'common.or': 'or',

    // Dynamic strings (used by site.js)
    'dynamic.demoRowsOne': '{count} row',
    'dynamic.demoRowsFew': '{count} rows',
    'dynamic.demoRowsMany': '{count} rows',
    'dynamic.demoRowsOther': '{count} rows',
    'dynamic.demoRowsOf': '{shown} of {total} rows',
    'dynamic.demoSelectHint': 'Mark cells: the status line adds them up',
    'dynamic.demoCount': 'Count {count}',
    'dynamic.demoStats':
      'Count {count} · Sum {sum} · Avg {avg} · Min {min} · Max {max}',

    // Shared scene snippets (index.html & features.html)
    'scene.join': 'join',
    'scene.table': 'table',
    'scene.view': 'view',
    'scene.twoConditions': '2 conditions · values are bound',
    'scene.threeChanges': '3 changes',
    'scene.editSummary': '1 changed · 1 new · 1 to delete',
    'scene.previewSql': 'Preview SQL',
    'scene.writeCmdS': 'Write ⌘S',
    'scene.write': 'Write',
    'scene.planOp': 'operation',
    'scene.planRows': 'rows',
    'scene.planOwnTime': 'own time',
    'scene.planHintFull':
      'Most of the time is spent in “Seq Scan on orders”. Estimated 900 rows, got 48,112: the statistics may be out of date.',
    'scene.planHintShort':
      'Estimated 900 rows, got 48,112: the statistics may be out of date.',
    'scene.production': 'PRODUCTION',
    'scene.asksBeforeWrite': 'asks before anything that writes',
    'scene.runOnLive': 'Run this on shop-live?',
    'scene.writesInTx':
      'The statement writes. It runs in a transaction: you see how many rows it touched before you commit.',
    'scene.cancel': 'Cancel',
    'scene.run': 'Run',

    // index.html
    'index.heroEyebrow': 'SQL client · macOS · Windows · Linux',
    'index.heroTitle': 'Query. Read. Change. {{accent:Commit.}}',
    'index.heroLead':
      'A SQL client for people who keep their hands on the keys. {{b:PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, ClickHouse, DuckDB and SQLite}} in one window; results stay in the Rust backend and the grid fetches only the rows you look at.',
    'index.heroNote': 'Free and open source (MIT). No account, no telemetry.',
    'index.demoAria': 'Live demo of Schema Commander, simulated in your browser',
    'index.demoEditorAria': 'The statement',
    'index.demoRun': 'Run {{kbd:⌘↵}}',
    'index.demoTop': 'Top customers',
    'index.demoOpen': 'Not shipped',
    'index.demoMonth': 'Revenue by month',
    'index.demoFilterPlaceholder': 'Filter the result … try “se” or “open”',
    'index.demoFilterAria': 'Filter the rows of the demo result',
    'index.demoEmpty': 'No row matches the filter.',
    'index.demoHintTry':
      '{{b:Try it:}} pick a statement or a table, click a column head to sort, drag over cells, type in the filter.',
    'index.demoHintSim':
      'Simulated in your browser. The real one asks a real database.',
    'index.marqueeAria': 'What it speaks',
    'index.marqueeSsh': 'SSH tunnel',
    'index.marqueeTls': 'TLS with your own CA',
    'index.numbersEyebrow': 'what is in the box',
    'index.numbersHeading': 'The rows stay in Rust. The window shows a slice.',
    'index.numbersLead':
      'A result is stored by the backend, in memory and above a limit on disk. Sorting, filtering, searching, adding up and comparing happen there, so the window never holds more than it paints.',
    'index.stat1': 'kinds of database the drivers are tested against',
    'index.stat2': 'actions, each with a shortcut you can change',
    'index.stat3': 'colour schemes, all WCAG AA, and your own',
    'index.stat4': 'times the app asks “save?”: every text is backed up',
    'index.numbersNote':
      'Tested against PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, ClickHouse, DuckDB, SQLite, CockroachDB, TimescaleDB and YugabyteDB, Trino, libSQL and Firebird; it also connects to BigQuery, Snowflake, Db2 and Cloudflare D1. {{a:databases.html|What differs between them, and what is not yet proven}}',
    'index.tourEyebrow': 'question to answer, in six steps',
    'index.tourHeading':
      'From “where is that order?” to the row, and on to the fix.',
    'index.step1DataTitle': 'query.sql · completion',
    'index.step1Eyebrow': 'completion',
    'index.step1Title': 'It knows your schema. Even the join.',
    'index.step1P1':
      'Tables behind {{code:FROM}}, the columns of an alias behind {{code:o.}}, and behind {{code:JOIN}} the whole condition, taken from the foreign key.',
    'index.step1P2':
      'An error is underlined at the place the database names, with its code, detail and hint beside it.',
    'index.step2Eyebrow': 'tables as tables',
    'index.step2Title': 'Filter, sort, follow the key.',
    'index.step2P1':
      'Open a table and filter it with conditions; the values are always bound, never written into the SQL. Sorting happens on the server.',
    'index.step2P2':
      '{{kbd:F4}} on {{code:customer_id = 3}} shows that customer, {{kbd:Alt+F7}} lists every table that points to the row, with counts.',
    'index.step3DataTitle': 'products · 3 changes',
    'index.step3Eyebrow': 'edit data',
    'index.step3Title': 'Change cells. Nothing is sent while you type.',
    'index.step3P1':
      'Changes are collected and shown in colour: changed, new, to delete. Look at them as SQL, undo them, then write them together in one transaction: all rows or none.',
    'index.step3P2':
      'A row somebody else changed in the meantime is reported, not overwritten.',
    'index.step4DataTitle': 'query.sql · plan',
    'index.step4Eyebrow': 'execution plan',
    'index.step4Title': 'See where the time goes.',
    'index.step4P1':
      'The plan of every database as one tree table: rows estimated and actual, own and total time. The expensive operation and the wrong estimate stand out, with a hint in words.',
    'index.step4P2':
      '“With execution” runs the statement inside a transaction that is rolled back.',
    'index.step5DataTitle': 'shop · ER diagram',
    'index.step5Eyebrow': 'ER diagram',
    'index.step5Title': 'The schema as a picture.',
    'index.step5P1':
      'A whole schema, or one table with its neighbours. It arranges itself, tables can be moved, and the same content is there as lists.',
    'index.step5P2': 'Export as SVG, Mermaid or DBML.',
    'index.step6DataTitle': 'shop-live · production',
    'index.step6Eyebrow': 'protection',
    'index.step6Title': 'Production says so. And asks.',
    'index.step6P1':
      'A connection gets a level: free, ask before writing, or read only. Every statement is classified in the backend, the window only puts the question.',
    'index.step6P2':
      'Transactions show their state as the server reports it; closing a tab with an open one asks first.',
    'index.step6More': 'Every feature in detail',
    'index.moreEyebrow': 'the rest of the toolbox',
    'index.moreHeading': 'The details you miss everywhere else.',
    'index.bento1Title': 'Parameters',
    'index.bento1Desc':
      '{{code::name}}, {{code:${name}}}, {{code:?}} or {{code:$1}}: the app asks for the values when the statement runs, remembers them per tab and hands them to the driver. A value never becomes part of the SQL text, the history or a log.',
    'index.bento2Title': 'Figures of the selection',
    'index.bento2Desc':
      'Mark cells and the status line adds them up. Exactly: a {{code:NUMERIC(38,10)}} sum is right to the last digit.',
    'index.bento3Title': 'Go to anything',
    'index.bento3Desc':
      'A few letters find a table, view, routine, column, tab or connection across all schemas. By word starts, with typos.',
    'index.bento4Title': 'Copy as, export',
    'index.bento4Desc':
      'The selection as TSV, CSV, JSON, Markdown, HTML, {{code:INSERT}}, {{code:IN (…)}} or {{code:WHERE}}. A whole result into a file, also Excel and gzip, as a job you can stop.',
    'index.bento5Title': 'Value panel',
    'index.bento5Desc':
      'The whole value of a cell beside the grid: long text, JSON and XML laid out, binary as hex or as a picture. 50 MB in one cell stay usable.',
    'index.bento6Glyph': '≠ result 1 · result 2',
    'index.bento6Title': 'Compare two results',
    'index.bento6Desc':
      'By key columns or by position, with tolerances. Run a statement again and see what changed. Worked out in Rust, also for millions of rows.',
    'index.bento7Title': 'Saved queries and snippets',
    'index.bento7Desc':
      'Plain {{code:.sql}} files in a folder of your choice, with name and tags in a comment header: share them with Git. {{code:sel}} + {{kbd:Tab}} becomes a statement with placeholders.',
    'index.bento8Title': 'Import a file',
    'index.bento8Desc':
      'Preview, mapping by name, a proposed {{code:CREATE TABLE}}. Written with bound values, all or nothing or block by block.',
    'index.bento9Title': 'Copy between servers',
    'index.bento9Desc':
      'Tables from one connection to another, also across databases. Types are mapped and every loss is named before it runs.',
    'index.bento10Title': 'Charts',
    'index.bento10Desc':
      'Lines, bars, scatter plots from a result. A million points are thinned in Rust without losing a peak.',
    'index.dbEyebrow': 'seven drivers, eleven databases',
    'index.dbHeading': 'Your databases. Behind a tunnel, if they are.',
    'index.dbLead':
      'Profiles in folders with colour tags, passwords only in the keychain of your system. A connection comes from a URL, or from what DBeaver, DataGrip, {{code:.pgpass}} or {{code:.my.cnf}} already know.',
    'index.flowAria':
      'PostgreSQL, MySQL and MariaDB, SQL Server and Oracle, and ClickHouse reach Schema Commander directly or through an SSH tunnel; SQLite and DuckDB files are opened directly',
    'index.flowPgSub': 'and three relatives',
    'index.flowMysqlSub': 'one driver, both flavours',
    'index.flowMssqlSub': 'GO batches · PL/SQL blocks',
    'index.flowChSub': 'over HTTP · to read',
    'index.flowSqliteSub': 'files · Parquet, CSV, JSON',
    'index.flowTunnel': 'TLS · SSH tunnel',
    'index.flowTunnelSub': 'host key checked',
    'index.flowListPg':
      'and what speaks its protocol: CockroachDB, TimescaleDB, YugabyteDB',
    'index.flowListMssql':
      'GO batches, PL/SQL blocks; Oracle without an Instant Client',
    'index.flowListCh': 'over HTTP, to read and analyse',
    'index.flowListFb': 'drivers in pure Rust, no client to install',
    'index.flowListSqlite':
      'files on your disk; DuckDB also reads Parquet, CSV and JSON',
    'index.flowListTunnel':
      'your own CA, client certificate, host key checked',
    'index.dbMore': 'Connecting, tunnels, and what differs per database',
    'index.aiEyebrow': 'read, to an assistant',
    'index.aiHeading': 'Let your AI ask. You decide what runs.',
    'index.aiLead':
      'Over the Model Context Protocol, an assistant on the same computer reads the structure, runs reading queries within limits and proposes statements. Anything that writes waits for your click on a statement you can read.',
    'index.aiNote':
      'Off by default. No port while it is off. Each connection gets its own level.',
    'index.aiMore': 'Eight tools, four levels, the safety model',
    'index.chatMsg1': 'Which customers have not ordered since March?',
    'index.chatTool1': 'shop · public: 4 tables',
    'index.chatTool3': 'read only · 3 rows',
    'index.chatTool4': 'the statement, in a new tab',
    'index.chatMsg2':
      'Three of them: Dana Kowalski, Emre Yilmaz and Hana Novak. Their last orders are from February. The statement is in a new tab if you want to change it.',
    'index.schemesEyebrow': 'theme = …',
    'index.schemesHeading': 'Seventeen colour schemes. All pass WCAG AA.',
    'index.schemesLead':
      'From One Dark to Solarized Light to a C64. Editor and grid follow every one, “follow system” takes a light and a dark one of your choice, and a live editor makes your own.',
    'index.schemesAria': 'Colour scheme',
    'index.schemeComment': '-- revenue per country, this year',
    'index.schemeRows': '6 rows',
    'index.schemeStats': 'Count 2 · Sum 22,347.25 · Avg 11,173.63',
    'index.schemesNote':
      'The colours above are the real values of each scheme, not screenshots.',
    'index.platformsEyebrow': 'one app, three systems',
    'index.platformsHeading': 'macOS, Windows and Linux.',
    'index.platformsLead':
      'Built with Tauri, Rust and Angular. The editor is editlicious, the grids are the GuiExpert Table. Six languages (English, German, French, Spanish, Polish and Russian), following the system or switched while the app runs.',
    'index.osMac':
      'Apple Silicon and Intel in one universal app, with a native menu bar.',
    'index.osWin':
      'The menu bar is drawn by the window, with the same actions and shortcuts.',
    'index.osWinPkg': 'installer · .msi',
    'index.osLinux': 'For desktops with WebKitGTK.',
    'index.page1Desc': 'Everything the client does, chapter by chapter.',
    'index.page2Desc': 'Connecting, tunnels, protection, differences.',
    'index.page3Desc': 'MCP: what an assistant can do, and what it cannot.',
    'index.page4Desc': 'All shortcuts per system, and questions.',
    'index.ctaReadSource': 'Read the source',

    // features.html
    'features.heroTitle': 'Everything it does.',
    'features.heroLead':
      'Six chapters: write a statement, read what comes back, change data, understand a schema, run the server, and make the app yours.',
    'features.subnavAria': 'Chapters',
    'features.ch1': '1 · Write',
    'features.ch2': '2 · Read',
    'features.ch3': '3 · Change',
    'features.ch4': '4 · Understand',
    'features.ch5': '5 · Operate',
    'features.ch6': '6 · The app',
    'features.writeEyebrow': 'chapter 1 · write',
    'features.writeHeading': 'An editor that knows the database.',
    'features.writeLead':
      'Tabs that never ask to be saved, completion from the catalog, and a run that takes the selection, the statement under the caret or the whole script.',
    'features.runTitle': 'Run',
    'features.runTagline': 'The selection, the statement, or the script.',
    'features.runP1':
      'A script is split by the rules of its database: dollar quoting in PostgreSQL, {{code:DELIMITER}} in MySQL, {{code:GO}} in SQL Server, PL/SQL blocks in Oracle. Each statement gets a result tab with its title and row count, messages come with timings.',
    'features.runP2':
      'Cancel ends the statement on the server and keeps the session. A time limit is optional.',
    'features.runKeys':
      '{{kbd:Cmd/Ctrl+Enter}} statement · {{kbd:Cmd/Ctrl+Shift+Enter}} script · {{kbd:Cmd/Ctrl+.}} cancel',
    'features.runPill2': '2 · status · 3 rows',
    'features.runPill3': '3 · running …',
    'features.compTitle': 'Completion',
    'features.compTagline': 'Tables, the columns of an alias, the join.',
    'features.compP1':
      'Behind {{code:FROM}} come tables and views, behind {{code:o.}} the columns of what {{code:o}} stands for, behind {{code:JOIN}} the condition from the foreign key. Keywords and types fit the database of the tab.',
    'features.compP2':
      '“Go to anything” finds a table, view, routine, column, tab or connection across all schemas from a few letters.',
    'features.compKeys':
      '{{kbd:Ctrl+Space}} complete · {{kbd:Cmd/Ctrl+P}} go to anything',
    'features.errTitle': 'Errors where they happen',
    'features.errTagline': 'Underlined in the editor, explained beside it.',
    'features.errP1':
      'The place the database names is marked and the caret jumps there. Code, detail and hint of the server are shown apart, not as one long line.',
    'features.errHint':
      '{{b:column "contry" does not exist}} · Hint: perhaps you meant “customers.country”. · line 1, column 14',
    'features.fmtTitle': 'Format SQL',
    'features.fmtTagline':
      'Only white space and keyword case change. Checked.',
    'features.fmtP1':
      'The selection, the statement or the script, as one undo step. Keyword case, indentation, line width, commas and {{code:AND}}/{{code:OR}} are settings with a live preview.',
    'features.fmtP2':
      'Strings, comments and quoted names are never touched: the formatter compares the tokens of its result with those of your text and leaves the text alone if they differ.',
    'features.fmtKeys':
      '{{kbd:Cmd/Ctrl+Shift+F}} format · {{kbd:Cmd/Ctrl+/}} comment',
    'features.fmtWin': 'before · after',
    'features.mParamTitle': 'Parameters',
    'features.mParamDesc':
      'Asked when the statement runs, remembered per tab, bound by the driver. Run again with the same values with {{kbd:Cmd/Ctrl+Alt+Enter}}.',
    'features.mTabsGlyph': 'tabs',
    'features.mTabsTitle': 'Tabs that keep their text',
    'features.mTabsDesc':
      'Each tab has its own connection and session. The text is backed up as you type and is back after a restart or a crash.',
    'features.mSavedTitle': 'Saved queries',
    'features.mSavedDesc':
      'Plain files in a folder of your choice, with name, description and tags in a comment header. A sidebar view with search and preview.',
    'features.mSnipTitle': 'Snippets',
    'features.mSnipDesc':
      'A short word and {{kbd:Tab}} become a statement with placeholders to tab through. A set per database, and your own.',
    'features.mHistGlyph': 'history',
    'features.mHistTitle': 'History',
    'features.mHistDesc':
      'Every statement with connection, time and outcome, searchable. It can be switched off and deleted for good.',
    'features.mSplitGlyph': 'split',
    'features.mSplitTitle': 'Two tab groups',
    'features.mSplitDesc':
      'Side by side or stacked, the result below or beside the editor, hidden or maximised, and a zen mode.',
    'features.readEyebrow': 'chapter 2 · read',
    'features.readHeading': 'A result is more than a grid.',
    'features.readLead':
      'It stays in the backend. The window asks for the slice it shows, and for answers: sorted, filtered, found, added up.',
    'features.cellsTitle': 'Cells as they are',
    'features.cellsTagline':
      'NULL is not an empty string, and it looks different.',
    'features.cellsP1':
      'NULL, empty text, numbers, booleans and binary data each have their look; the type stands in the column head. Control characters are made visible, long values are cut on screen only.',
    'features.cellsP2':
      'Keep columns at the left, hide them, move them, fit their widths. The column list finds one of 500 columns by name. The layout is remembered per table.',
    'features.cellsKeys': '{{kbd:Cmd/Ctrl+K}} {{kbd:Cmd/Ctrl+C}} column list',
    'features.cellsWin': 'result 1 · 5 rows',
    'features.cellsEmpty': '(empty)',
    'features.sortTitle': 'Sort, filter, search',
    'features.sortTagline': 'Without running the statement again.',
    'features.sortP1':
      'A table opens as a table view: conditions on columns and {{code:ORDER BY}} run on the server, with bound values. Any other result is filtered and sorted where it lies, in the backend’s store.',
    'features.sortP2':
      'Search the result for text, a whole word or a regular expression, in all columns or one. The first hits come at once, {{kbd:F3}} walks through them.',
    'features.sortKeys':
      '{{kbd:Cmd/Ctrl+F}} in the grid · {{kbd:Cmd/Ctrl+G}} go to row · {{kbd:Alt+↓}} next other value',
    'features.sortFind': 'Find',
    'features.sortHits': '3 of 12 hits · column id',
    'features.figTitle': 'Figures of the selection',
    'features.figTagline': 'Count, sum, mean, smallest, largest. Exact.',
    'features.figP1':
      'Mark cells and the status line shows the figures, added up in the backend as decimals: a {{code:NUMERIC(38,10)}} sum is right to the last digit. For dates it shows the span, for text the lengths. A click copies a figure.',
    'features.figP2':
      '“Summarize the column” adds the ten most frequent values.',
    'features.figKeys':
      '{{kbd:Cmd/Ctrl+K}} {{kbd:Cmd/Ctrl+A}} summarize the column',
    'features.figRows': '4 rows',
    'features.figStats':
      'Count 3 · Sum 5,571.55 · Avg 1,857.18 · Min 1,650.00 · Max 2,117.45',
    'features.mValTitle': 'Value panel',
    'features.mValDesc':
      'The whole value of the cell under the cursor: long text, JSON and XML laid out without changing a digit, binary as hex or as a picture, instants in UTC.',
    'features.mRowGlyph': 'row',
    'features.mRowTitle': 'A row as a form',
    'features.mRowDesc':
      'Every column a line beside the grid, filtered by column name. Marked rows stand side by side with what differs.',
    'features.mPinGlyph': 'pin',
    'features.mPinTitle': 'Result tabs, pinned',
    'features.mPinDesc':
      'Pin a result so the next run keeps it, move it into a tab of its own, and compare two of them by key or by position.',
    'features.mChartTitle': 'Chart',
    'features.mChartDesc':
      'Lines over time, bars, scatter plots, suggested from the column types. Zoom, tooltip, legend, export as SVG.',
    'features.mCopyTitle': 'Copy as',
    'features.mCopyDesc':
      'TSV, CSV, JSON, Markdown, HTML, {{code:INSERT}}, {{code:IN (…)}}, {{code:WHERE}}. Written by the backend, with literals of the database.',
    'features.mExpTitle': 'Export',
    'features.mExpDesc':
      'CSV, TSV, JSON, NDJSON, {{code:INSERT}}, Markdown, HTML, Excel, optionally gzip. A job with progress that you can stop.',
    'features.changeEyebrow': 'chapter 3 · change',
    'features.changeHeading': 'See the statement before it runs.',
    'features.changeLead':
      'Whatever writes is collected first, shown as SQL, and written in one transaction. The window never sends SQL of its own: the backend builds it, with every value bound.',
    'features.editTitle': 'Edit data',
    'features.editTagline': 'Cells, rows, blocks from a spreadsheet.',
    'features.editP1':
      'Change cells with {{kbd:F2}} or a double click, with NULL and the default at hand. Add a row, duplicate rows, mark rows to delete, paste a block of cells, fill down.',
    'features.editP2':
      'Everything is written together: deletes, then changes, then inserts. Each statement must touch exactly one row, or all of it is rolled back. A row somebody else changed in the meantime is reported.',
    'features.editKeys':
      '{{kbd:Cmd/Ctrl+S}} write · {{kbd:Cmd/Ctrl+Shift+I}} new row · {{kbd:Cmd/Ctrl+D}} fill down',
    'features.editWin': 'products · 3 changes',
    'features.structTitle': 'Edit the structure',
    'features.structTagline': 'Columns, indexes, keys and checks as a form.',
    'features.structP1':
      'The statements are shown before they run, with the steps that may lose data marked. Where the database allows it, they run in one transaction.',
    'features.structP2':
      'New table, duplicate, empty, drop. The definition of a view or a routine opens as a statement that replaces it.',
    'features.structWin': 'products · structure',
    'features.structWarn2': 'may cut values longer than 40 characters',
    'features.structWarn3': 'drops a column and its data',
    'features.mImpTitle': 'Import a file',
    'features.mImpDesc':
      'Read as a stream in any common encoding. Preview, mapping by name, a proposed {{code:CREATE TABLE}}; all or nothing, or block by block with an error file.',
    'features.mTransferTitle': 'Copy tables',
    'features.mTransferDesc':
      'From one connection to another, also across databases, as a stream. Types are mapped, losses named, tables go in the order of their foreign keys.',
    'features.mTestTitle': 'Test data',
    'features.mTestDesc':
      'A generator per column, proposed from type, key and name. The same seed gives the same rows; unique columns and foreign keys are respected.',
    'features.mTxTitle': 'Transactions',
    'features.mTxDesc':
      'A session per tab, auto-commit or manual. The state comes from the server, never from a guess, and closing a tab with an open transaction asks.',
    'features.underEyebrow': 'chapter 4 · understand',
    'features.underHeading': 'What is in there, and how it hangs together.',
    'features.underLead':
      'A schema tree, details for every object, relations to walk along, a diagram, a comparison, and the plan of a statement.',
    'features.fkTitle': 'Follow foreign keys',
    'features.fkTagline':
      'From an order to its customer, and back to all their orders.',
    'features.fkP1':
      '{{kbd:F4}} opens the referenced row: in the tab, in a new one, or as a quick look. {{kbd:Alt+F7}} lists the tables that point to the row, with counts. Several marked rows at once, composite keys, a path with back and forward.',
    'features.fkP2':
      'Where the database defines no relation, you add your own.',
    'features.fkKeys':
      '{{kbd:F4}} follow · {{kbd:Shift+F4}} quick look · {{kbd:Alt+←/→}} back, forward',
    'features.fkRefBy': 'Referenced by',
    'features.planTitle': 'Execution plan',
    'features.planTagline': 'One tree table for every database.',
    'features.planP1':
      'Whatever the database returns (JSON, XML, a text tree) is read into one model: rows estimated and actual, own and total time, cost. Hints name what stands out.',
    'features.planP2':
      '“With execution” really runs the statement: inside a transaction that is rolled back, and after the protection of the connection has agreed.',
    'features.planKeys': '{{kbd:Cmd/Ctrl+K}} {{kbd:Cmd/Ctrl+X}} plan',
    'features.cmpTitle': 'Compare two schemas',
    'features.cmpTagline': 'What is only here, only there, or different.',
    'features.cmpP1':
      'Two schemas, or a schema and a saved snapshot. Both definitions stand side by side, and a migration script opens in a tab as a proposal.',
    'features.cmpP2':
      'The app never runs that script. Every step that may lose data is commented out and marked.',
    'features.cmpWin': 'staging → production',
    'features.cmpDanger': '-- DANGER: drops the column and its data',
    'features.cmpBar': '6 differences in 4 tables',
    'features.mTreeGlyph': 'tree',
    'features.mTreeTitle': 'Schema tree',
    'features.mTreeDesc':
      'Schemas, tables, views, routines of the active connection, with a filter and actions on every node. Names are quoted the way the database wants them.',
    'features.mDdlTitle': 'Object details',
    'features.mDdlDesc':
      'Columns, indexes, constraints, relations, privileges, statistics, and the DDL to read, copy or open in a tab.',
    'features.mErTitle': 'ER diagram',
    'features.mErDesc':
      'A schema or a table with its neighbours, arranged by itself. Export as SVG, Mermaid or DBML.',
    'features.mSearchTitle': 'Search on the server',
    'features.mSearchDesc':
      'Where does a text stand? In the rows of all tables, with limits, and in the definitions of views, routines, triggers, checks and defaults.',
    'features.opEyebrow': 'chapter 5 · operate',
    'features.opHeading': 'The server, not only its tables.',
    'features.opLead':
      'Who is connected, who may do what, and a copy before you change anything.',
    'features.monTitle': 'Server monitor',
    'features.monTagline': 'Sessions, running statements, who blocks whom.',
    'features.monP1':
      'Reads again on a beat. Cancel a statement or end a session after a question. Statements of other people are shown and nothing more: they never reach the history or a log.',
    'features.monWin': 'shop-live · monitor',
    'features.monSec': 'seconds',
    'features.monBlocked': 'blocked by',
    'features.monSessions': '4 sessions',
    'features.monState': '1 active · 2 waiting',
    'features.monCancel': 'Cancel statement …',
    'features.rightsTitle': 'Users and rights',
    'features.rightsTagline': 'What each may do, and through which role.',
    'features.rightsP1':
      'Users, roles and memberships, a matrix of tables × rights. Changes are collected and shown as statements, with what is dangerous marked, and run after a question.',
    'features.rightsP2':
      'A password is never shown: not in the preview, not in the history, not in a log. PostgreSQL gets a SCRAM verifier instead of the password itself.',
    'features.rightsWin': 'shop · rights of “report”',
    'features.rightsTable': 'table',
    'features.rightsVia': '✓ via readers',
    'features.rightsNew': '✓ new',
    'features.mBackupTitle': 'Back up and restore',
    'features.mBackupDesc':
      'With the tools of the database, found on the machine and started without a shell; the password is never an argument. A SQLite file is copied; a simple SQL export works without tools.',
    'features.mProtGlyph': 'free · ask · read only',
    'features.mProtTitle': 'Protection',
    'features.mProtDesc':
      'A level per connection. Statements are classified as reading, writing, DDL or dangerous in the backend, which also puts the question.',
    'features.mAiTitle': 'AI control',
    'features.mAiDesc':
      'Off by default. An assistant reads the structure, runs reading queries and proposes the rest. {{a:ai.html|How it works}}',
    'features.appEyebrow': 'chapter 6 · the app',
    'features.appHeading': 'Yours to arrange.',
    'features.appLead':
      'Shortcuts, colours, language and layout are settings, and they survive a restart.',
    'features.mPalTitle': 'Command palette',
    'features.mPalDesc':
      'Every function is an action with a name. The palette finds it, the menu shows it with its current shortcut.',
    'features.mKeysTitle': 'Your shortcuts',
    'features.mKeysDesc':
      'A keymap per system and an editor for your own keys, with chords. {{a:keyboard.html|The defaults}}',
    'features.mSchemesGlyph': '17 + yours',
    'features.mSchemesTitle': 'Colour schemes',
    'features.mSchemesDesc':
      'Fixed or following the system. A live editor for every colour with contrast hints, import and export.',
    'features.mLangTitle': 'Six languages',
    'features.mLangDesc':
      'English, German, French, Spanish, Polish and Russian — detected from the system or switched while the app runs.',
    'features.mSettingsTitle': 'Settings',
    'features.mSettingsDesc':
      'One dialog with search, reset per value, export and import.',
    'features.mMenuGlyph': 'menu',
    'features.mMenuTitle': 'Menus',
    'features.mMenuDesc':
      'A native menu bar on macOS, one drawn by the window elsewhere, and context menus. All made of the same actions.',

    // databases.html
    'db.heroEyebrow': 'to …',
    'db.heroTitle': 'Your databases, as they are.',
    'db.heroLead':
      'Servers reached by their own protocol or over HTTP, two databases that live in a file, and three relatives of PostgreSQL the app recognises on its own. Each dialect keeps its rules: quoting, script separators, plans, transactions.',
    'db.kindsEyebrow': 'nineteen kinds of database',
    'db.kindsHeading': 'What it speaks.',
    'db.pgDesc':
      'Dollar quoting in scripts, {{code:EXPLAIN}} as JSON, sessions that are read only on the server, roles with SCRAM.',
    'db.mysqlDesc':
      '{{code:DELIMITER}} in scripts, backticks for names, users with hosts. One driver for MySQL and MariaDB.',
    'db.mariaDesc':
      'Recognised by what the server says about itself. Its own tools ({{code:mariadb-dump}}, {{code:mariadb}}) are found as well.',
    'db.mssqlDesc':
      '{{code:GO}} splits batches, names in brackets, plans as XML, logins and users.',
    'db.mssqlTag': 'simple SQL export',
    'db.sqliteDesc':
      'A file on your disk. And a demo database in memory, there from the first start, to try everything without a server.',
    'db.sqliteTag': 'a copy of the file',
    'db.pgRelDesc':
      'They speak PostgreSQL’s protocol. The app finds out who answers and adapts: cancel, transaction state, catalog.',
    'db.pgRelTag': 'connect as PostgreSQL',
    'db.oracleDesc':
      'A driver in pure Rust: no Instant Client to install. PL/SQL blocks end at a line with {{code:/}}, dates are bound as dates. Run, browse, details with DDL, edit rows, search.',
    'db.notYetTag': 'plans, monitor, rights: not yet',
    'db.chDesc':
      'Over its HTTP interface, to read and analyse: run, cancel, browse, filter, search. It has no transactions and no unique keys, so rows are not edited in the grid.',
    'db.readAnalyseTag': 'read and analyse',
    'db.duckDesc':
      'Built in. A file or {{code::memory:}}, and {{code:SELECT * FROM \'sales.parquet\'}} just works. Nothing is downloaded: extensions are never loaded on their own.',
    'db.trinoDesc':
      'Over HTTP, one profile per catalog: run, cancel, browse, filter, search. The driver itself keeps a session to reading; values become checked literals, because the protocol binds none.',
    'db.libsqlDesc':
      'SQLite’s dialect behind a server: everything that works for a SQLite file, but the copy as a backup. An open transaction is kept alive by a heartbeat.',
    'db.libsqlTag': 'token over TLS',
    'db.d1Desc':
      'Over Cloudflare’s REST API with an API token: run and read in SQLite’s dialect. One request per statement, so there are no transactions and rows are not edited.',
    'db.d1Tag': 'not yet run against Cloudflare',
    'db.fbDesc':
      'A driver in pure Rust. Run, cancel, browse, details, edit rows, search; {{code:NUMERIC}} values keep every digit, {{code:SET TERM}} splits scripts.',
    'db.bqDesc':
      'Over Google’s REST API with the key file of a service account: run, cancel, browse datasets, filter, search. Mind the cost: a table view reads the table.',
    'db.bqTag': 'checked against the emulator only',
    'db.sfDesc':
      'Over its SQL API with a programmatic access token or a key pair: run, cancel, browse, filter, search, with the default warehouse and role of the user.',
    'db.sfTag': 'not yet run against a real account',
    'db.db2Desc':
      'Db2 for Linux, UNIX and Windows with a driver in pure Rust: no IBM client to install. Run, cancel, browse, filter, search; every statement is committed as it ran.',
    'db.db2Tag': 'never run against a server yet',
    'db.kindsNote':
      'The drivers are tested against real servers, started in containers; SQLite and DuckDB run inside the tests. The exceptions are named on their cards: Cloudflare D1, Snowflake and Db2 are written from their documentation, BigQuery ran against its emulator.',
    'db.connectEyebrow': 'a profile',
    'db.connectHeading': 'Connecting.',
    'db.connectLead':
      'A connection is a profile: where, as whom, how secured. Profiles live in folders, carry a colour that marks their tabs, and never hold a secret.',
    'db.keychainTitle': 'Passwords in the keychain',
    'db.keychainTagline': 'Not in a file. Not in an export.',
    'db.keychainP':
      'After a login that worked, the password goes to the keychain of your system: Keychain on macOS, Credential Manager on Windows, the Secret Service on Linux. The file with the profiles can be read by anyone without telling them anything.',
    'db.keychainComment': '// no password here, ever',
    'db.sshTitle': 'SSH tunnel',
    'db.sshTagline':
      'For the database that is not on the internet. Most are not.',
    'db.sshP':
      'Sign in with the SSH agent, a key or a password. The host key is checked against your {{code:known_hosts}}; an unknown key asks you to confirm its fingerprint, a changed key is refused. {{code:~/.ssh/config}} is read for host names and users, and nothing in it is ever executed.',
    'db.sshWin': 'shop-live · tunnel',
    'db.sshComment': '# you → bastion → database',
    'db.tlsTitle': 'TLS, the way your server wants it',
    'db.tlsTagline': 'From “off” to “verify everything”.',
    'db.tlsP':
      'Choose the mode per connection, bring your own certificate authority, and a client certificate if the server asks for one. The same settings are handed to the backup tools, so a dump runs as securely as the session.',
    'db.tlsMode': 'verify the certificate and the host name',
    'db.tlsConnected': 'connected',
    'db.tlsStatus':
      'PostgreSQL · certificate and host name checked · through bastion.example.com',
    'db.mUrlTitle': 'From a URL',
    'db.mUrlDesc':
      'Paste a connection URL and the profile is filled in. A password in the URL goes to the keychain, not into the profile.',
    'db.mToolsTitle': 'From other tools',
    'db.mToolsDesc':
      'Read the connections of DBeaver and DataGrip, and what {{code:.pgpass}}, {{code:pg_service.conf}}, {{code:.my.cnf}} and the environment know.',
    'db.mExportGlyph': 'export',
    'db.mExportTitle': 'Take them with you',
    'db.mExportDesc':
      'Export your profiles to a file and import them elsewhere. Without passwords.',
    'db.protEyebrow': 'the accident',
    'db.protHeading': 'Protection for production.',
    'db.protLead':
      'Every connection has a level. The backend classifies each statement as reading, writing, DDL or dangerous and decides; the window only shows the question.',
    'db.lvFreeGlyph': 'free',
    'db.lvFreeTitle': 'Free',
    'db.lvFreeDesc':
      'Only what is dangerous asks first: a {{code:DELETE}} or {{code:UPDATE}} without {{code:WHERE}}, a {{code:DROP}}, a {{code:TRUNCATE}}.',
    'db.lvAskGlyph': 'ask',
    'db.lvAskTitle': 'Ask',
    'db.lvAskDesc':
      'Everything but reading asks first. For what is dangerous you type the name of the connection.',
    'db.lvRoGlyph': 'read only',
    'db.lvRoTitle': 'Read only',
    'db.lvRoDesc':
      'Nothing but reading runs. Editing, importing, copying into it and restoring are refused in the backend.',
    'db.protNote':
      'The same check guards everything that writes: the editor, the grid, structure changes, import, copying tables, test data, rights, ending a session.',
    'db.diffEyebrow': 'dialect',
    'db.diffHeading': 'What differs, and how the app deals with it.',
    'db.rowSplit': 'Scripts are split at',
    'db.t1SplitPg': '{{code:;}}, with dollar quoting',
    'db.t1SplitMysql': '{{code:;}} and {{code:DELIMITER}}',
    'db.t1SplitMssql': '{{code:;}} and {{code:GO}}',
    'db.rowQuote': 'Names are quoted as',
    'db.rowParams': 'Parameters',
    'db.t1Params':
      '{{code::name}}, {{code:${name}}}, {{code:?}}, {{code:$1}}: which forms count is set per connection; the driver binds the values',
    'db.rowAiRo': 'Reading only, for an assistant',
    'db.t1RoPg': 'read-only transaction on the server',
    'db.t1RoMysql': 'read-only session on the server',
    'db.t1RoMssql': 'a transaction that is rolled back',
    'db.rowBackup': 'Back up and restore',
    'db.t1BkMysql': 'mysqldump or mariadb-dump, mysql',
    'db.t1BkMssql': 'simple SQL export',
    'db.t1BkSqlite': 'a copy of the file',
    'db.rowNoTools': 'Without tools',
    'db.t1NoTools': 'a simple SQL export written by the app, and its restore',
    'db.t2SplitOracle': '{{code:;}}, PL/SQL blocks at a line with {{code:/}}',
    'db.t2SplitCh': '{{code:;}}, with backslash escapes',
    'db.t2SplitDuck': '{{code:;}}, with dollar quoting',
    'db.rowBind': 'Values are bound as',
    'db.t2BindOracle': '{{code::1}}, a date as a date',
    'db.t2RoOracle': 'a transaction that is rolled back',
    'db.t2RoCh': '{{code:readonly = 1}} on the session of the server',
    'db.t2RoDuck': 'structure only: a query there could read any file',
    'db.rowTx': 'Transactions',
    'db.t2TxOracle': 'auto-commit by the app, or manual',
    'db.t2TxCh': 'none',
    'db.t2TxDuck': 'yes, one database shared by all tabs of a profile',
    'db.rowMissing': 'Not there yet',
    'db.t2MissOracle': 'plan, monitor, rights, edit structure, backup',
    'db.t2MissCh': 'edit rows, import, copy tables, plan, monitor, rights',
    'db.t2MissDuck': 'plan, edit structure',
    'db.diffNote':
      'Plans, object details, DDL, the ER diagram, schema compare, the monitor and rights read the catalog of each database with bound parameters. What a database does not offer yet is hidden for its connections, not left to fail.',

    // ai.html
    'ai.heroEyebrow': 'read, to an assistant',
    'ai.heroTitle': 'Your AI asks. You decide what runs.',
    'ai.heroLead':
      'Over the {{a:https://modelcontextprotocol.io|Model Context Protocol}}, an assistant such as Claude Code uses the running app: it reads the structure, runs reading queries within limits, and proposes everything else. {{b:Off by default.}}',
    'ai.chatMsg1': 'The order report is slow. Why?',
    'ai.chatTool1': 'orders: 6 columns, 1 index',
    'ai.chatTool2': 'Seq Scan on orders, 48,112 rows',
    'ai.chatMsg2':
      'The report filters on {{mono:placed_at}}, and there is no index on it. I proposed one: you will see the statement in the app, and it runs only if you click “Run”.',
    'ai.levelsEyebrow': 'connection WHEN …',
    'ai.levelsHeading': 'Four levels, per connection.',
    'ai.levelsLead':
      'What an assistant may do is decided in the backend, connection by connection. The assistant never opens a connection: it works on the ones you opened.',
    'ai.lv1Glyph': 'off',
    'ai.lv1Title': 'Off',
    'ai.lv1Desc':
      'Nothing. The connection is not even named. This is the default, and it stays the default for every connection with a protection level until you say otherwise.',
    'ai.lv2Glyph': 'structure',
    'ai.lv2Title': 'Structure only',
    'ai.lv2Desc':
      'Schemas, tables, columns, keys, DDL. No statement of the assistant runs, not even a plan: its estimates come from the data.',
    'ai.lv3Glyph': 'read',
    'ai.lv3Title': 'Reading queries',
    'ai.lv3Desc':
      'One reading statement per call, on a session that may only read on the server, for at most 30 seconds, within the limits below.',
    'ai.lv4Glyph': 'propose',
    'ai.lv4Title': 'Writing as a proposal',
    'ai.lv4Desc':
      'The assistant may propose statements that write. Each one is shown to you and runs only after your click. A read-only connection never writes, not even this way.',
    'ai.toolsHeading': 'Eight tools.',
    'ai.colTool': 'Tool',
    'ai.colNeeds': 'Needs',
    'ai.colDoes': 'What it does',
    'ai.needStructure': 'structure',
    'ai.needRead': 'read',
    'ai.needReadPropose': 'read / propose',
    'ai.t1Desc': 'Version and limits',
    'ai.t2Desc':
      'Id, name, kind, open or not, level. No host, no user, no password',
    'ai.t3Desc': 'The schemas, or the objects of one schema',
    'ai.t4Desc': 'Columns, keys, relations, DDL',
    'ai.t5Desc': '{{b:One}} reading statement, limited',
    'ai.t6Desc': 'The estimated plan, without execution',
    'ai.t7Desc': 'Text into a new tab. Nothing runs',
    'ai.t8Desc': 'A proposal to you. It runs only after your click',
    'ai.readingEyebrow': 'twice',
    'ai.readingHeading': 'What “reading” means.',
    'ai.readingLead':
      'Two locks, not one. The statement must be classified as reading by the same check that protects production. And it runs on a session of its own that the {{b:server}} allows only to read.',
    'ai.r1Title': 'Read-only transactions',
    'ai.r1Desc':
      '{{code:default_transaction_read_only}} on the session of the assistant.',
    'ai.r2Title': 'Read-only session',
    'ai.r2Desc': '{{code:SET SESSION TRANSACTION READ ONLY}}.',
    'ai.r3Desc': 'The pragma is set for the call and taken back afterwards.',
    'ai.r4Title': 'Rolled back',
    'ai.r4Desc':
      'They have no such switch for a session: the statement runs in a transaction that is rolled back.',
    'ai.r5Desc':
      'Set on the session of the server, where it cannot be taken back. Table functions that reach out ({{code:url}}, {{code:file}}, {{code:remote}}) do not count as reading.',
    'ai.r6Title': 'Structure only',
    'ai.r6Desc':
      'A query there can read any file of the computer, so none is run for an assistant.',
    'ai.r7Glyph': 'one statement',
    'ai.r7Title': 'No session control',
    'ai.r7Desc':
      '{{code:BEGIN}}, {{code:COMMIT}}, {{code:USE}}, {{code:SET}} and the like do not count as reading.',
    'ai.r8Title': 'A time limit',
    'ai.r8Desc': 'A call ends after thirty seconds at the latest.',
    'ai.limitsHeading': 'What may leave.',
    'ai.limitsLead':
      'Whatever an assistant reads goes to the assistant, and with it to its provider. So the answer is bounded, and you can see every call.',
    'ai.stat1': 'rows per answer by default, 1,000 at most',
    'ai.stat2': 'characters per answer by default',
    'ai.stat3': 'characters per value, then it is cut and says so',
    'ai.stat4': 'token between the assistant’s helper and the app',
    'ai.faq1Q': 'Hidden columns',
    'ai.faq1P1':
      'Columns whose {{b:name}} contains {{code:password}}, {{code:passwd}}, {{code:pwd}}, {{code:secret}}, {{code:token}}, {{code:api_key}}, {{code:private_key}}, {{code:credential}} or a pattern of your own come back as {{code:[hidden]}}.',
    'ai.faq1P2':
      'This is a filter over names, and it says so: an alias ({{code:SELECT password AS x}}) or an expression gets around it. If you need to be sure, give the connection “structure only”, or give the assistant a database user of its own without rights on those columns.',
    'ai.faq2Q': 'Proposals',
    'ai.faq2P1':
      '{{code:propose_query}} shows you the statement, the connection and the reason the assistant gives, as plain text. “Run” opens a tab and runs the statement like one you typed: with the protection of the connection, in your history. The assistant learns whether you accepted, the rows affected, or the start of the error.',
    'ai.faq2P2':
      'There is one dialog per proposal, “Run” is disabled for a moment so a click meant for something else does not land on it, and after five minutes a proposal no longer runs. Statements with invisible or direction-changing characters are refused: what you read is what runs.',
    'ai.faq3Q': 'Seeing what happens',
    'ai.faq3P1':
      'The status line says “AI connected” while an assistant is. The dialog keeps a protocol of every call: tool, connection, statement, rows, outcome. It lives in memory only. “Disconnect” cuts off every assistant; switching the control off closes the port and removes the file with the token.',
    'ai.faq4Q': 'Data are not instructions',
    'ai.faq4P1':
      'Text from a database (values, names, comments) can pretend to be an instruction to the assistant. The app runs nothing that stands in data, and its answers tell the assistant that values are data. Whether an assistant keeps to that is not up to the app. That is why everything that writes needs your click on a statement you can read yourself.',
    'ai.faq5Q': 'Errors',
    'ai.faq5P1':
      'If a statement that names a hidden pattern fails, the assistant only learns that it failed: an error text can quote values.',
    'ai.setupHeading': 'Set it up in four steps.',
    'ai.step1': '{{b:1.}} Menu {{b:Schema → AI control (MCP) …}}, switch it on.',
    'ai.step2': '{{b:2.}} Choose per connection what an assistant may do.',
    'ai.step3':
      '{{b:3.}} “Copy the command for Claude Code” and run it in a terminal, or copy the entry for the configuration file of another assistant.',
    'ai.step4':
      '{{b:4.}} “Test the connection” starts the helper the way an assistant would and asks the app through it.',
    'ai.setupNote1':
      'The helper {{code:schema-commander-mcp}} ships beside the app. It speaks MCP over stdio, knows no database and writes nothing down.',
    'ai.codeComment1': '# in a terminal',
    'ai.codeComment2': '# how the pieces talk',
    'ai.setupNote2':
      'The app listens only while the control is on, only on {{code:127.0.0.1}}, on a random port. Port and token stand in a file only your user can read.',
    'ai.ctaTechNotes': 'The technical notes',

    // keyboard.html
    'kb.heroEyebrow': 'keys',
    'kb.heroTitle': 'Hands on the keys.',
    'kb.heroLead':
      'Every function of the app is an action. An action has a name, a place in the menu, an entry in the command palette ({{kbd:Cmd/Ctrl+Shift+P}}) and a shortcut you can change.',
    'kb.shortcutsEyebrow': 'shortcuts per system',
    'kb.shortcutsHeading': 'The defaults.',
    'kb.shortcutsLead':
      'Two strokes in a row are a chord: {{kbd:⌘K}} {{kbd:⌘X}} means press one, then the other. Change any of them in the shortcut editor, {{kbd:Cmd/Ctrl+K}} {{kbd:Cmd/Ctrl+S}}. The keys of the editor itself (copy, paste, undo, find) stay with the editor.',
    'kb.filterPlaceholder': 'Filter … try “plan” or “result”',
    'kb.filterAria': 'Filter the shortcuts',
    'kb.colAction': 'Action',
    'kb.none':
      'No shortcut matches. The action may exist without a default key: look in the command palette.',
    'kb.note':
      'Actions without a default shortcut are not listed. They are all in the command palette and in the menu.',
    'kb.widgetsEyebrow': 'focus',
    'kb.widgetsHeading': 'Where a key acts.',
    'kb.widgetsLead':
      'A shortcut never surprises you in the wrong place: plain keys do not reach an action while you type, and the grid has keys of its own.',
    'kb.w1Glyph': 'editor',
    'kb.w1Title': 'In the SQL editor',
    'kb.w1Desc':
      'Copy, cut, paste, select all, undo, find ({{kbd:Cmd/Ctrl+F}}, {{kbd:F3}}) and completion ({{kbd:Ctrl+Space}}) belong to the editor. Plain keys and AltGr characters are always text.',
    'kb.w2Glyph': 'grid',
    'kb.w2Title': 'In a result',
    'kb.w2Desc':
      'Arrows, {{kbd:Shift}} + arrows for a range, {{kbd:Cmd/Ctrl+F}} searches the result (not the editor), {{kbd:F2}} edits a cell, {{kbd:F4}} follows a foreign key.',
    'kb.w3Glyph': 'tree · menu · dialog',
    'kb.w3Title': 'In lists, menus, dialogs',
    'kb.w3Desc':
      'Trees, menus, list boxes and splitters follow the ARIA authoring practices: arrows, {{kbd:Home}}, {{kbd:End}}, type to find, {{kbd:Esc}} closes.',
    'kb.faqEyebrow': 'questions',
    'kb.faqHeading': 'Asked before.',
    'kb.faq1Q': 'Where are my passwords?',
    'kb.faq1P':
      'In the keychain of your system (Keychain on macOS, Credential Manager on Windows, the Secret Service on Linux), or nowhere: a connection can ask each time. The file with the connection profiles never holds a secret, and neither does an export of them.',
    'kb.faq2Q': 'Does the app send anything anywhere?',
    'kb.faq2P':
      'No. There is no account, no telemetry and no update check. The app talks to the databases you connect it to, and to an SSH server if you set up a tunnel. The AI control is off until you switch it on, and then it listens on this computer only.',
    'kb.faq3Q': 'What happens to my text when the app crashes?',
    'kb.faq3P':
      'Every tab is backed up a moment after you type. After a restart or a crash the tabs are there again, with their text, their connection and the caret. That is why nothing asks “save?”. A tab that is a {{code:.sql}} file is saved to it with {{kbd:Cmd/Ctrl+S}} and keeps its encoding.',
    'kb.faq4Q': 'Can I break production by accident?',
    'kb.faq4P':
      'Less easily. Give the connection a protection level: “ask” puts a question before everything that is not reading, “read only” runs nothing else. The statement is classified in the backend, not by the window. Editing data, importing, copying tables and changing structure all go through the same check.',
    'kb.faq5Q': 'How large may a result be?',
    'kb.faq5P':
      'Results are kept by the backend, first in memory and above a limit in a file, with limits you can set. The grid asks for the rows on screen. Sorting, filtering, searching and the figures of a selection work on the stored result without running the statement again.',
    'kb.faq6Q': 'Why does Windows warn me when I open the app?',
    'kb.faq6P':
      'The macOS app is signed with an Apple Developer ID and notarized by Apple, so it opens like any other app. The Windows installers are not signed yet, so SmartScreen does not know the publisher: choose “More info” and “Run anyway”. The source of every release is the tag on GitHub; the packages are built there by a public workflow.',
    'kb.faq7Q': 'What is it built with?',
    'kb.faq7P':
      'Tauri 2 with a Rust backend and an Angular window. The SQL editor is {{a:https://krocon.de/products/editlicious/|editlicious}}, the grids are the {{a:https://gui.expert|GuiExpert Table}}. Every package carries the licences of what is inside; Help → About shows them.',
  };

  TRANSLATIONS.de = {
    // Page metadata
    'meta.index.title':
      'Schema Commander – ein tastaturgesteuerter SQL-Client für macOS, Windows und Linux',
    'meta.index.description':
      'Schema Commander ist ein schneller, tastaturgesteuerter SQL-Client für PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, ClickHouse, DuckDB und SQLite: Editor mit Vervollständigung, Ergebnisse in Rust, Bearbeiten mit Vorschau, Pläne, ER-Diagramme, KI-Steuerung. Kostenlos und Open Source (MIT).',
    'meta.index.ogTitle': 'Schema Commander – abfragen, lesen, ändern, committen',
    'meta.index.ogDescription':
      'Ein tastaturgesteuerter SQL-Client für macOS, Windows und Linux. PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, ClickHouse, DuckDB, SQLite. Kostenlos und Open Source.',
    'meta.features.title': 'Funktionen – Schema Commander',
    'meta.features.description':
      'Alles, was Schema Commander kann: SQL schreiben mit Vervollständigung und Formatierung, große Ergebnisse lesen, Daten mit Vorschau bearbeiten, Pläne, Diagramme und Schemavergleich, Sicherung, Import, Monitor und Rechte.',
    'meta.features.ogTitle': 'Funktionen – Schema Commander',
    'meta.features.ogDescription':
      'SQL schreiben mit Vervollständigung und Formatierung, große Ergebnisse lesen, Daten mit Vorschau bearbeiten, Ausführungspläne, ER-Diagramme, Schemavergleich, Sicherung, Monitor und Rechte.',
    'meta.databases.title': 'Datenbanken und Verbindungen – Schema Commander',
    'meta.databases.description':
      'Schema Commander verbindet sich mit PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, ClickHouse, Trino, Firebird, BigQuery, Snowflake, Db2, DuckDB und SQLite sowie CockroachDB, TimescaleDB, YugabyteDB, libSQL/Turso und Cloudflare D1: Profile, Schlüsselbund, SSH-Tunnel, TLS, Import und Produktionsschutz.',
    'meta.databases.ogTitle': 'Datenbanken und Verbindungen – Schema Commander',
    'meta.databases.ogDescription':
      'Neunzehn Datenbankarten, Profile in Ordnern, Schlüsselbund, SSH-Tunnel, TLS, Verbindungsimport und Schutz für die Produktion.',
    'meta.ai.title': 'KI-Steuerung über MCP – Schema Commander',
    'meta.ai.description':
      'Ein KI-Assistent auf demselben Rechner kann Schema Commander über das Model Context Protocol nutzen: Struktur lesen, Leseabfragen in Grenzen ausführen, Anweisungen zur Bestätigung vorschlagen. Acht Werkzeuge, vier Stufen pro Verbindung, standardmäßig aus.',
    'meta.ai.ogTitle': 'KI-Steuerung über MCP – Schema Commander',
    'meta.ai.ogDescription':
      'Acht MCP-Werkzeuge, vier Zugriffsstufen pro Verbindung, erzwungener Lesezugriff und Bestätigung vor jedem Schreiben. Standardmäßig aus.',
    'meta.keyboard.title': 'Tastatur und Fragen – Schema Commander',
    'meta.keyboard.description':
      'Alle Standard-Tastenkürzel von Schema Commander für macOS, Windows und Linux sowie Antworten auf häufige Fragen.',
    'meta.keyboard.ogTitle': 'Tastatur und Fragen – Schema Commander',
    'meta.keyboard.ogDescription':
      'Alle Standard-Tastenkürzel von Schema Commander für macOS, Windows und Linux sowie Antworten auf häufige Fragen.',

    // Common UI
    'common.skip': 'Zum Inhalt springen',
    'common.navAria': 'Seiten',
    'common.navFeatures': 'Funktionen',
    'common.navDatabases': 'Datenbanken',
    'common.navAi': 'KI-Steuerung',
    'common.navKeyboard': 'Tastatur',
    'common.navDownload': 'Download',
    'common.langLabel': 'Sprache',
    'common.allFeatures': 'Alle Funktionen',
    'common.ctaHeading': 'Ausführen.',
    'common.ctaDownloadGh': 'Auf GitHub herunterladen',
    'common.ctaNote':
      'Kostenlos und Open Source unter der MIT-Lizenz. Die macOS-App ist signiert und notarisiert; die Windows-Installer sind noch nicht signiert.',
    'common.footerGithub': 'Quellcode auf GitHub',
    'common.footerIssues': 'Problem melden',
    'common.footerLicense': 'MIT-Lizenz',
    'common.footerImprint': 'Impressum und Datenschutz (krocon.de)',
    'common.footerPrivacy':
      '© Marc Kronberg. Diese Seite setzt keine Cookies und lädt nichts von anderen Servern.',
    'common.chatAria': 'Beispielgespräch',
    'common.schemeDark': 'Dunkel',
    'common.schemeLight': 'Hell',
    'common.or': 'oder',

    // Dynamic strings
    'dynamic.demoRowsOne': '{count} Zeile',
    'dynamic.demoRowsFew': '{count} Zeilen',
    'dynamic.demoRowsMany': '{count} Zeilen',
    'dynamic.demoRowsOther': '{count} Zeilen',
    'dynamic.demoRowsOf': '{shown} von {total} Zeilen',
    'dynamic.demoSelectHint': 'Zellen markieren: die Statuszeile rechnet zusammen',
    'dynamic.demoCount': 'Anzahl {count}',
    'dynamic.demoStats':
      'Anzahl {count} · Summe {sum} · Schnitt {avg} · Min {min} · Max {max}',

    // Shared scene snippets
    'scene.join': 'Join',
    'scene.table': 'Tabelle',
    'scene.view': 'View',
    'scene.twoConditions': '2 Bedingungen · Werte gebunden',
    'scene.threeChanges': '3 Änderungen',
    'scene.editSummary': '1 geändert · 1 neu · 1 löschen',
    'scene.previewSql': 'SQL-Vorschau',
    'scene.writeCmdS': 'Schreiben ⌘S',
    'scene.write': 'Schreiben',
    'scene.planOp': 'Operation',
    'scene.planRows': 'Zeilen',
    'scene.planOwnTime': 'Eigenzeit',
    'scene.planHintFull':
      'Die meiste Zeit steckt in „Seq Scan on orders“. Geschätzt 900 Zeilen, erhalten 48.112: die Statistiken sind möglicherweise veraltet.',
    'scene.planHintShort':
      'Geschätzt 900 Zeilen, erhalten 48.112: die Statistiken sind möglicherweise veraltet.',
    'scene.production': 'PRODUKTION',
    'scene.asksBeforeWrite': 'fragt vor allem, was schreibt',
    'scene.runOnLive': 'Auf shop-live ausführen?',
    'scene.writesInTx':
      'Die Anweisung schreibt. Sie läuft in einer Transaktion: Sie sehen vor dem Commit, wie viele Zeilen betroffen sind.',
    'scene.cancel': 'Abbrechen',
    'scene.run': 'Ausführen',

    // index.html
    'index.heroEyebrow': 'SQL-Client · macOS · Windows · Linux',
    'index.heroTitle': 'Abfragen. Lesen. Ändern. {{accent:Committen.}}',
    'index.heroLead':
      'Ein SQL-Client für alle, die die Hände auf der Tastatur behalten. {{b:PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, ClickHouse, DuckDB und SQLite}} in einem Fenster; Ergebnisse bleiben im Rust-Backend und die Tabelle holt nur die sichtbaren Zeilen.',
    'index.heroNote':
      'Kostenlos und Open Source (MIT). Kein Konto, keine Telemetrie.',
    'index.demoAria': 'Live-Demo von Schema Commander, im Browser simuliert',
    'index.demoEditorAria': 'Die Anweisung',
    'index.demoRun': 'Ausführen {{kbd:⌘↵}}',
    'index.demoTop': 'Top-Kunden',
    'index.demoOpen': 'Nicht versandt',
    'index.demoMonth': 'Umsatz pro Monat',
    'index.demoFilterPlaceholder': 'Ergebnis filtern … z. B. „se“ oder „open“',
    'index.demoFilterAria': 'Zeilen des Demo-Ergebnisses filtern',
    'index.demoEmpty': 'Keine Zeile passt zum Filter.',
    'index.demoHintTry':
      '{{b:Ausprobieren:}} Anweisung oder Tabelle wählen, Spaltenkopf zum Sortieren klicken, Zellen markieren, im Filter tippen.',
    'index.demoHintSim':
      'Im Browser simuliert. Die echte App fragt eine echte Datenbank.',
    'index.marqueeAria': 'Was er spricht',
    'index.marqueeSsh': 'SSH-Tunnel',
    'index.marqueeTls': 'TLS mit eigener CA',
    'index.numbersEyebrow': 'was drinsteckt',
    'index.numbersHeading':
      'Die Zeilen bleiben in Rust. Das Fenster zeigt einen Ausschnitt.',
    'index.numbersLead':
      'Ein Ergebnis liegt im Backend – im Speicher und ab einem Limit auf der Platte. Sortieren, Filtern, Suchen, Summieren und Vergleichen laufen dort, sodass das Fenster nie mehr hält, als es zeichnet.',
    'index.stat1': 'Datenbankarten, gegen die die Treiber getestet sind',
    'index.stat2': 'Aktionen, jede mit anpassbarem Tastenkürzel',
    'index.stat3': 'Farbschemata, alle WCAG AA, plus eigene',
    'index.stat4': 'Mal die Frage „Speichern?“: jeder Text wird gesichert',
    'index.numbersNote':
      'Getestet gegen PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, ClickHouse, DuckDB, SQLite, CockroachDB, TimescaleDB und YugabyteDB, Trino, libSQL und Firebird; verbindet sich außerdem mit BigQuery, Snowflake, Db2 und Cloudflare D1. {{a:databases.html|Was sich unterscheidet und was noch nicht geprüft ist}}',
    'index.tourEyebrow': 'von der Frage zur Antwort, in sechs Schritten',
    'index.tourHeading':
      'Von „wo ist diese Bestellung?“ zur Zeile – und weiter zur Korrektur.',
    'index.step1DataTitle': 'query.sql · Vervollständigung',
    'index.step1Eyebrow': 'Vervollständigung',
    'index.step1Title': 'Kennt Ihr Schema. Sogar den Join.',
    'index.step1P1':
      'Tabellen hinter {{code:FROM}}, die Spalten eines Alias hinter {{code:o.}} und hinter {{code:JOIN}} die komplette Bedingung aus dem Fremdschlüssel.',
    'index.step1P2':
      'Ein Fehler wird genau an der Stelle unterstrichen, die die Datenbank nennt – mit Code, Detail und Hinweis daneben.',
    'index.step2Eyebrow': 'Tabellen als Tabellen',
    'index.step2Title': 'Filtern, sortieren, dem Schlüssel folgen.',
    'index.step2P1':
      'Öffnen Sie eine Tabelle und filtern Sie mit Bedingungen; Werte werden immer gebunden, nie in SQL eingesetzt. Sortiert wird auf dem Server.',
    'index.step2P2':
      '{{kbd:F4}} auf {{code:customer_id = 3}} zeigt diesen Kunden, {{kbd:Alt+F7}} listet jede Tabelle auf, die auf die Zeile verweist – samt Anzahl.',
    'index.step3DataTitle': 'products · 3 Änderungen',
    'index.step3Eyebrow': 'Daten bearbeiten',
    'index.step3Title': 'Zellen ändern. Beim Tippen wird nichts gesendet.',
    'index.step3P1':
      'Änderungen werden gesammelt und farbig markiert: geändert, neu, zum Löschen. Als SQL ansehen, rückgängig machen und dann zusammen in einer Transaktion schreiben: alle Zeilen oder keine.',
    'index.step3P2':
      'Eine Zeile, die inzwischen jemand anderes geändert hat, wird gemeldet statt überschrieben.',
    'index.step4DataTitle': 'query.sql · Plan',
    'index.step4Eyebrow': 'Ausführungsplan',
    'index.step4Title': 'Sehen, wo die Zeit bleibt.',
    'index.step4P1':
      'Der Plan jeder Datenbank als eine Baumtabelle: geschätzte und echte Zeilen, Eigen- und Gesamtzeit. Die teure Operation und die falsche Schätzung stechen hervor, mit Hinweis in Worten.',
    'index.step4P2':
      '„Mit Ausführung“ führt die Anweisung in einer Transaktion aus, die wieder zurückgerollt wird.',
    'index.step5DataTitle': 'shop · ER-Diagramm',
    'index.step5Eyebrow': 'ER-Diagramm',
    'index.step5Title': 'Das Schema als Bild.',
    'index.step5P1':
      'Ein ganzes Schema oder eine Tabelle mit ihren Nachbarn. Ordnet sich selbst an, Tabellen lassen sich verschieben, und derselbe Inhalt steht als Listen bereit.',
    'index.step5P2': 'Export als SVG, Mermaid oder DBML.',
    'index.step6DataTitle': 'shop-live · Produktion',
    'index.step6Eyebrow': 'Schutz',
    'index.step6Title': 'Produktion sagt es klar. Und fragt nach.',
    'index.step6P1':
      'Eine Verbindung bekommt eine Stufe: frei, vor dem Schreiben fragen oder nur lesen. Jede Anweisung wird im Backend eingestuft, das Fenster stellt nur die Rückfrage.',
    'index.step6P2':
      'Transaktionen zeigen ihren Zustand direkt vom Server; das Schließen eines Tabs mit offener Transaktion fragt vorher nach.',
    'index.step6More': 'Alle Funktionen im Detail',
    'index.moreEyebrow': 'der Rest des Werkzeugkastens',
    'index.moreHeading': 'Die Details, die woanders fehlen.',
    'index.bento1Title': 'Parameter',
    'index.bento1Desc':
      '{{code::name}}, {{code:${name}}}, {{code:?}} oder {{code:$1}}: Die App fragt beim Ausführen nach den Werten, merkt sie sich pro Tab und übergibt sie dem Treiber. Ein Wert landet nie im SQL-Text, im Verlauf oder in einem Log.',
    'index.bento2Title': 'Kennzahlen der Auswahl',
    'index.bento2Desc':
      'Markieren Sie Zellen und die Statuszeile rechnet sie zusammen. Exakt: eine {{code:NUMERIC(38,10)}}-Summe stimmt bis zur letzten Stelle.',
    'index.bento3Title': 'Springen zu allem',
    'index.bento3Desc':
      'Wenige Buchstaben finden Tabelle, View, Routine, Spalte, Tab oder Verbindung über alle Schemata hinweg. Nach Wortanfängen, auch mit Tippfehlern.',
    'index.bento4Title': 'Kopieren als, Export',
    'index.bento4Desc':
      'Die Auswahl als TSV, CSV, JSON, Markdown, HTML, {{code:INSERT}}, {{code:IN (…)}} oder {{code:WHERE}}. Ein ganzes Ergebnis in eine Datei, auch Excel und gzip, als abbrechbarer Job.',
    'index.bento5Title': 'Wert-Feld',
    'index.bento5Desc':
      'Der ganze Wert einer Zelle neben dem Raster: langer Text, formatiertes JSON und XML, Binärdaten als Hex oder Bild. 50 MB in einer Zelle bleiben bedienbar.',
    'index.bento6Glyph': '≠ Ergebnis 1 · Ergebnis 2',
    'index.bento6Title': 'Zwei Ergebnisse vergleichen',
    'index.bento6Desc':
      'Nach Schlüsselspalten oder Position, mit Toleranzen. Anweisung erneut ausführen und sehen, was sich geändert hat. In Rust berechnet, auch für Millionen Zeilen.',
    'index.bento7Title': 'Gespeicherte Abfragen und Textbausteine',
    'index.bento7Desc':
      'Normale {{code:.sql}}-Dateien in einem Ordner Ihrer Wahl, mit Name und Tags im Kommentarkopf: einfach mit Git teilen. {{code:sel}} + {{kbd:Tab}} wird zur Anweisung mit Platzhaltern.',
    'index.bento8Title': 'Datei importieren',
    'index.bento8Desc':
      'Vorschau, Zuordnung nach Namen, ein vorgeschlagenes {{code:CREATE TABLE}}. Mit gebundenen Werten geschrieben, alles oder nichts oder blockweise.',
    'index.bento9Title': 'Zwischen Servern kopieren',
    'index.bento9Desc':
      'Tabellen von einer Verbindung zur anderen, auch zwischen verschiedenen Datenbanken. Typen werden abgebildet und jeder Verlust vorher benannt.',
    'index.bento10Title': 'Diagramme',
    'index.bento10Desc':
      'Linien, Balken, Streudiagramme direkt aus einem Ergebnis. Eine Million Punkte werden in Rust ausgedünnt, ohne eine Spitze zu verlieren.',
    'index.dbEyebrow': 'sieben Treiber, elf Datenbanken',
    'index.dbHeading': 'Ihre Datenbanken. Auch hinter einem Tunnel.',
    'index.dbLead':
      'Profile in Ordnern mit Farbmarkierungen, Passwörter nur im Schlüsselbund Ihres Systems. Eine Verbindung entsteht aus einer URL oder aus dem, was DBeaver, DataGrip, {{code:.pgpass}} oder {{code:.my.cnf}} bereits kennen.',
    'index.flowAria':
      'PostgreSQL, MySQL und MariaDB, SQL Server und Oracle sowie ClickHouse erreichen Schema Commander direkt oder durch einen SSH-Tunnel; SQLite- und DuckDB-Dateien werden direkt geöffnet',
    'index.flowPgSub': 'und drei Verwandte',
    'index.flowMysqlSub': 'ein Treiber, beide Varianten',
    'index.flowMssqlSub': 'GO-Batches · PL/SQL-Blöcke',
    'index.flowChSub': 'über HTTP · zum Lesen',
    'index.flowSqliteSub': 'Dateien · Parquet, CSV, JSON',
    'index.flowTunnel': 'TLS · SSH-Tunnel',
    'index.flowTunnelSub': 'Host-Key geprüft',
    'index.flowListPg':
      'und was sein Protokoll spricht: CockroachDB, TimescaleDB, YugabyteDB',
    'index.flowListMssql':
      'GO-Batches, PL/SQL-Blöcke; Oracle ohne Instant Client',
    'index.flowListCh': 'über HTTP, zum Lesen und Analysieren',
    'index.flowListFb': 'Treiber in reinem Rust, kein Client nötig',
    'index.flowListSqlite':
      'Dateien auf der Platte; DuckDB liest auch Parquet, CSV und JSON',
    'index.flowListTunnel':
      'eigene CA, Client-Zertifikat, Host-Key geprüft',
    'index.dbMore': 'Verbinden, Tunnel und Unterschiede je Datenbank',
    'index.aiEyebrow': 'Lesezugriff für einen Assistenten',
    'index.aiHeading': 'Lassen Sie Ihre KI fragen. Sie bestimmen, was läuft.',
    'index.aiLead':
      'Über das Model Context Protocol liest ein Assistent auf demselben Rechner die Struktur, führt Leseabfragen in festen Grenzen aus und schlägt Anweisungen vor. Alles, was schreibt, wartet auf Ihren Klick auf lesbares SQL.',
    'index.aiNote':
      'Standardmäßig aus. Kein offener Port, solange sie aus ist. Jede Verbindung hat ihre eigene Stufe.',
    'index.aiMore': 'Acht Werkzeuge, vier Stufen, das Sicherheitsmodell',
    'index.chatMsg1': 'Welche Kunden haben seit März nicht mehr bestellt?',
    'index.chatTool1': 'shop · public: 4 Tabellen',
    'index.chatTool3': 'nur lesen · 3 Zeilen',
    'index.chatTool4': 'die Anweisung, in einem neuen Tab',
    'index.chatMsg2':
      'Drei davon: Dana Kowalski, Emre Yilmaz und Hana Novak. Ihre letzten Bestellungen sind vom Februar. Die Anweisung liegt in einem neuen Tab, falls Sie sie anpassen möchten.',
    'index.schemesEyebrow': 'Schema = …',
    'index.schemesHeading': 'Siebzehn Farbschemata. Alle bestehen WCAG AA.',
    'index.schemesLead':
      'Von One Dark über Solarized Light bis zum C64. Editor und Tabelle folgen jedem Schema, „System folgen“ wählt Ihr bevorzugtes helles und dunkles, und ein Live-Editor baut eigene.',
    'index.schemesAria': 'Farbschema',
    'index.schemeComment': '-- Umsatz pro Land, dieses Jahr',
    'index.schemeRows': '6 Zeilen',
    'index.schemeStats': 'Anzahl 2 · Summe 22.347,25 · Schnitt 11.173,63',
    'index.schemesNote':
      'Die Farben oben sind die echten Werte jedes Schemas, keine Screenshots.',
    'index.platformsEyebrow': 'eine App, drei Systeme',
    'index.platformsHeading': 'macOS, Windows und Linux.',
    'index.platformsLead':
      'Gebaut mit Tauri, Rust und Angular. Der Editor ist editlicious, die Tabellen sind GuiExpert Table. Sechs Sprachen (Englisch, Deutsch, Französisch, Spanisch, Polnisch und Russisch), automatisch nach System oder im laufenden Betrieb umschaltbar.',
    'index.osMac':
      'Apple Silicon und Intel in einer Universal-App, mit nativer Menüleiste.',
    'index.osWin':
      'Die Menüleiste wird vom Fenster gezeichnet, mit denselben Aktionen und Kürzeln.',
    'index.osWinPkg': 'Installer · .msi',
    'index.osLinux': 'Für Desktops mit WebKitGTK.',
    'index.page1Desc': 'Alles, was der Client kann, Kapitel für Kapitel.',
    'index.page2Desc': 'Verbinden, Tunnel, Schutz, Unterschiede.',
    'index.page3Desc': 'MCP: was ein Assistent darf und was nicht.',
    'index.page4Desc': 'Alle Tastenkürzel je System und Antworten auf Fragen.',
    'index.ctaReadSource': 'Quellcode ansehen',

    // features.html
    'features.heroTitle': 'Alles, was er kann.',
    'features.heroLead':
      'Sechs Kapitel: Anweisung schreiben, Ergebnisse lesen, Daten ändern, Schema verstehen, Server betreiben und die App einrichten.',
    'features.subnavAria': 'Kapitel',
    'features.ch1': '1 · Schreiben',
    'features.ch2': '2 · Lesen',
    'features.ch3': '3 · Ändern',
    'features.ch4': '4 · Verstehen',
    'features.ch5': '5 · Betreiben',
    'features.ch6': '6 · Die App',
    'features.writeEyebrow': 'Kapitel 1 · Schreiben',
    'features.writeHeading': 'Ein Editor, der die Datenbank kennt.',
    'features.writeLead':
      'Tabs, die nie nach „Speichern?“ fragen, Vervollständigung aus dem Katalog und ein Ausführen für Auswahl, Anweisung unter dem Cursor oder das ganze Skript.',
    'features.runTitle': 'Ausführen',
    'features.runTagline': 'Die Auswahl, die Anweisung oder das Skript.',
    'features.runP1':
      'Ein Skript wird nach den Regeln seiner Datenbank zerlegt: Dollar-Quoting in PostgreSQL, {{code:DELIMITER}} in MySQL, {{code:GO}} in SQL Server, PL/SQL-Blöcke in Oracle. Jede Anweisung bekommt einen Ergebnis-Reiter mit Titel und Zeilenzahl, Meldungen kommen mit Laufzeiten.',
    'features.runP2':
      'Abbrechen beendet die Anweisung auf dem Server und hält die Sitzung offen. Ein Zeitlimit ist optional.',
    'features.runKeys':
      '{{kbd:Cmd/Ctrl+Enter}} Anweisung · {{kbd:Cmd/Ctrl+Shift+Enter}} Skript · {{kbd:Cmd/Ctrl+.}} abbrechen',
    'features.runPill2': '2 · status · 3 Zeilen',
    'features.runPill3': '3 · läuft …',
    'features.compTitle': 'Vervollständigung',
    'features.compTagline': 'Tabellen, die Spalten eines Alias, der Join.',
    'features.compP1':
      'Hinter {{code:FROM}} kommen Tabellen und Views, hinter {{code:o.}} die Spalten dessen, wofür {{code:o}} steht, hinter {{code:JOIN}} die Bedingung aus dem Fremdschlüssel. Schlüsselwörter und Typen passen zur Datenbank des Tabs.',
    'features.compP2':
      '„Springen zu allem“ findet Tabelle, View, Routine, Spalte, Tab oder Verbindung über alle Schemata hinweg aus wenigen Buchstaben.',
    'features.compKeys':
      '{{kbd:Ctrl+Space}} vervollständigen · {{kbd:Cmd/Ctrl+P}} springen zu allem',
    'features.errTitle': 'Fehler dort, wo sie passieren',
    'features.errTagline': 'Im Editor unterstrichen, daneben erklärt.',
    'features.errP1':
      'Die Stelle, die die Datenbank nennt, wird markiert und der Cursor springt dorthin. Code, Detail und Hinweis des Servers stehen getrennt statt als eine lange Zeile.',
    'features.errHint':
      '{{b:column "contry" does not exist}} · Hinweis: vielleicht meinten Sie „customers.country“. · Zeile 1, Spalte 14',
    'features.fmtTitle': 'SQL formatieren',
    'features.fmtTagline':
      'Nur Leerzeichen und Groß-/Kleinschreibung ändern sich. Geprüft.',
    'features.fmtP1':
      'Auswahl, Anweisung oder Skript als ein Rückgängig-Schritt. Schlüsselwort-Schreibung, Einrückung, Zeilenbreite, Kommas und {{code:AND}}/{{code:OR}} lassen sich mit Live-Vorschau einstellen.',
    'features.fmtP2':
      'Strings, Kommentare und gequotete Namen bleiben unberührt: der Formatierer vergleicht die Tokens seines Ergebnisses mit Ihrem Text und lässt den Text in Ruhe, falls sie abweichen.',
    'features.fmtKeys':
      '{{kbd:Cmd/Ctrl+Shift+F}} formatieren · {{kbd:Cmd/Ctrl+/}} kommentieren',
    'features.fmtWin': 'vorher · nachher',
    'features.mParamTitle': 'Parameter',
    'features.mParamDesc':
      'Werden beim Lauf abgefragt, pro Tab gemerkt und vom Treiber gebunden. Mit denselben Werten erneut ausführen per {{kbd:Cmd/Ctrl+Alt+Enter}}.',
    'features.mTabsGlyph': 'Tabs',
    'features.mTabsTitle': 'Tabs, die ihren Text behalten',
    'features.mTabsDesc':
      'Jeder Tab hat seine eigene Verbindung und Sitzung. Der Text wird beim Tippen gesichert und ist nach einem Neustart oder Absturz wieder da.',
    'features.mSavedTitle': 'Gespeicherte Abfragen',
    'features.mSavedDesc':
      'Normale Dateien in einem Ordner Ihrer Wahl, mit Name, Beschreibung und Tags im Kommentarkopf. Eine Seitenleiste mit Suche und Vorschau.',
    'features.mSnipTitle': 'Textbausteine',
    'features.mSnipDesc':
      'Ein kurzes Wort und {{kbd:Tab}} werden zu einer Anweisung mit Platzhaltern zum Durchtabben. Ein Satz pro Datenbank plus eigene.',
    'features.mHistGlyph': 'Verlauf',
    'features.mHistTitle': 'Verlauf',
    'features.mHistDesc':
      'Jede Anweisung mit Verbindung, Zeitpunkt und Ergebnis, durchsuchbar. Lässt sich abschalten und dauerhaft löschen.',
    'features.mSplitGlyph': 'Teilen',
    'features.mSplitTitle': 'Zwei Tab-Gruppen',
    'features.mSplitDesc':
      'Nebeneinander oder übereinander, Ergebnis unter oder neben dem Editor, ausgeblendet oder maximiert, plus Zen-Modus.',
    'features.readEyebrow': 'Kapitel 2 · Lesen',
    'features.readHeading': 'Ein Ergebnis ist mehr als ein Raster.',
    'features.readLead':
      'Es bleibt im Backend. Das Fenster fragt nach dem sichtbaren Ausschnitt und nach Antworten: sortiert, gefiltert, gefunden, summiert.',
    'features.cellsTitle': 'Zellen, wie sie sind',
    'features.cellsTagline':
      'NULL ist kein leerer Text und sieht auch anders aus.',
    'features.cellsP1':
      'NULL, leerer Text, Zahlen, Wahrheitswerte und Binärdaten haben ihr eigenes Aussehen; der Typ steht im Spaltenkopf. Steuerzeichen werden sichtbar gemacht, lange Werte nur am Bildschirm gekürzt.',
    'features.cellsP2':
      'Spalten links fixieren, ausblenden, verschieben, Breiten anpassen. Die Spaltenliste findet eine von 500 Spalten nach Namen. Das Layout wird pro Tabelle gemerkt.',
    'features.cellsKeys': '{{kbd:Cmd/Ctrl+K}} {{kbd:Cmd/Ctrl+C}} Spaltenliste',
    'features.cellsWin': 'Ergebnis 1 · 5 Zeilen',
    'features.cellsEmpty': '(leer)',
    'features.sortTitle': 'Sortieren, filtern, suchen',
    'features.sortTagline': 'Ohne die Anweisung erneut auszuführen.',
    'features.sortP1':
      'Eine Tabelle öffnet als Tabellenansicht: Bedingungen auf Spalten und {{code:ORDER BY}} laufen auf dem Server mit gebundenen Werten. Jedes andere Ergebnis wird direkt im Speicher des Backends gefiltert und sortiert.',
    'features.sortP2':
      'Suchen Sie im Ergebnis nach Text, ganzem Wort oder regulärem Ausdruck, in allen Spalten oder einer. Die ersten Treffer erscheinen sofort, {{kbd:F3}} springt weiter.',
    'features.sortKeys':
      '{{kbd:Cmd/Ctrl+F}} im Raster · {{kbd:Cmd/Ctrl+G}} zu Zeile · {{kbd:Alt+↓}} nächster anderer Wert',
    'features.sortFind': 'Suchen',
    'features.sortHits': '3 von 12 Treffern · Spalte id',
    'features.figTitle': 'Kennzahlen der Auswahl',
    'features.figTagline': 'Anzahl, Summe, Schnitt, Minimum, Maximum. Exakt.',
    'features.figP1':
      'Markieren Sie Zellen und die Statuszeile zeigt die Kennzahlen, im Backend als Dezimalzahlen summiert: eine {{code:NUMERIC(38,10)}}-Summe stimmt bis zur letzten Stelle. Bei Daten die Spanne, bei Text die Längen. Ein Klick kopiert einen Wert.',
    'features.figP2':
      '„Spalte zusammenfassen“ ergänzt die zehn häufigsten Werte.',
    'features.figKeys':
      '{{kbd:Cmd/Ctrl+K}} {{kbd:Cmd/Ctrl+A}} Spalte zusammenfassen',
    'features.figRows': '4 Zeilen',
    'features.figStats':
      'Anzahl 3 · Summe 5.571,55 · Schnitt 1.857,18 · Min 1.650,00 · Max 2.117,45',
    'features.mValTitle': 'Wert-Feld',
    'features.mValDesc':
      'Der ganze Wert der Zelle unter dem Cursor: langer Text, formatiertes JSON und XML ohne Ziffern zu verändern, Binärdaten als Hex oder Bild, Zeitpunkte in UTC.',
    'features.mRowGlyph': 'Zeile',
    'features.mRowTitle': 'Zeile als Formular',
    'features.mRowDesc':
      'Jede Spalte eine Zeile neben dem Raster, filterbar nach Spaltennamen. Markierte Zeilen stehen mit ihren Unterschieden nebeneinander.',
    'features.mPinGlyph': 'Pin',
    'features.mPinTitle': 'Ergebnis-Reiter, angepinnt',
    'features.mPinDesc':
      'Pinnen Sie ein Ergebnis, damit der nächste Lauf es behält, legen Sie es in einen eigenen Tab und vergleichen Sie zwei davon nach Schlüssel oder Position.',
    'features.mChartTitle': 'Diagramm',
    'features.mChartDesc':
      'Linien über die Zeit, Balken, Streudiagramme, vorgeschlagen aus den Spaltentypen. Zoom, Tooltip, Legende, Export als SVG.',
    'features.mCopyTitle': 'Kopieren als',
    'features.mCopyDesc':
      'TSV, CSV, JSON, Markdown, HTML, {{code:INSERT}}, {{code:IN (…)}}, {{code:WHERE}}. Vom Backend geschrieben, mit den Literalen der Datenbank.',
    'features.mExpTitle': 'Export',
    'features.mExpDesc':
      'CSV, TSV, JSON, NDJSON, {{code:INSERT}}, Markdown, HTML, Excel, optional gzip. Ein abbrechbarer Job mit Fortschritt.',
    'features.changeEyebrow': 'Kapitel 3 · Ändern',
    'features.changeHeading': 'Die Anweisung sehen, bevor sie läuft.',
    'features.changeLead':
      'Alles, was schreibt, wird erst gesammelt, als SQL gezeigt und in einer Transaktion geschrieben. Das Fenster sendet kein eigenes SQL: das Backend baut es mit gebundenen Werten.',
    'features.editTitle': 'Daten bearbeiten',
    'features.editTagline': 'Zellen, Zeilen, Blöcke aus einer Tabellenkalkulation.',
    'features.editP1':
      'Zellen ändern mit {{kbd:F2}} oder Doppelklick, NULL und Default griffbereit. Zeile anlegen, Zeilen duplizieren, zum Löschen vormerken, Zellblock einfügen, nach unten füllen.',
    'features.editP2':
      'Alles wird zusammen geschrieben: erst Löschen, dann Änderungen, dann Einfügen. Jede Anweisung darf genau eine Zeile treffen, sonst wird alles zurückgerollt. Eine zwischenzeitlich geänderte Zeile wird gemeldet.',
    'features.editKeys':
      '{{kbd:Cmd/Ctrl+S}} schreiben · {{kbd:Cmd/Ctrl+Shift+I}} neue Zeile · {{kbd:Cmd/Ctrl+D}} nach unten füllen',
    'features.editWin': 'products · 3 Änderungen',
    'features.structTitle': 'Struktur bearbeiten',
    'features.structTagline': 'Spalten, Indizes, Schlüssel und Checks als Formular.',
    'features.structP1':
      'Die Anweisungen werden vor der Ausführung gezeigt, potenziell verlustbehaftete Schritte markiert. Wo die Datenbank es zulässt, laufen sie in einer Transaktion.',
    'features.structP2':
      'Neue Tabelle, duplizieren, leeren, löschen. Die Definition einer View oder Routine öffnet als Anweisung, die sie ersetzt.',
    'features.structWin': 'products · Struktur',
    'features.structWarn2': 'kann Werte über 40 Zeichen abschneiden',
    'features.structWarn3': 'löscht eine Spalte samt ihren Daten',
    'features.mImpTitle': 'Datei importieren',
    'features.mImpDesc':
      'Als Stream in jeder gängigen Kodierung gelesen. Vorschau, Zuordnung nach Namen, vorgeschlagenes {{code:CREATE TABLE}}; alles oder nichts oder blockweise mit Fehlerdatei.',
    'features.mTransferTitle': 'Tabellen kopieren',
    'features.mTransferDesc':
      'Von einer Verbindung zur anderen, auch über Datenbankgrenzen hinweg, als Stream. Typen werden abgebildet, Verluste benannt, Tabellen folgen ihren Fremdschlüsseln.',
    'features.mTestTitle': 'Testdaten',
    'features.mTestDesc':
      'Ein Generator pro Spalte, vorgeschlagen aus Typ, Schlüssel und Name. Derselbe Seed liefert dieselben Zeilen; eindeutige Spalten und Fremdschlüssel werden eingehalten.',
    'features.mTxTitle': 'Transaktionen',
    'features.mTxDesc':
      'Eine Sitzung pro Tab, Auto-Commit oder manuell. Der Zustand kommt vom Server, nie geraten, und das Schließen eines Tabs mit offener Transaktion fragt nach.',
    'features.underEyebrow': 'Kapitel 4 · Verstehen',
    'features.underHeading': 'Was drin ist – und wie es zusammenhängt.',
    'features.underLead':
      'Ein Schemabaum, Details zu jedem Objekt, Beziehungen zum Entlanghangeln, ein Diagramm, ein Vergleich und der Plan einer Anweisung.',
    'features.fkTitle': 'Fremdschlüsseln folgen',
    'features.fkTagline':
      'Von einer Bestellung zu ihrem Kunden und zurück zu all seinen Bestellungen.',
    'features.fkP1':
      '{{kbd:F4}} öffnet die referenzierte Zeile: im selben Tab, in einem neuen oder als Kurzansicht. {{kbd:Alt+F7}} listet die Tabellen auf, die auf die Zeile zeigen, samt Anzahl. Mehrere markierte Zeilen auf einmal, zusammengesetzte Schlüssel, ein Verlauf mit Zurück und Vor.',
    'features.fkP2':
      'Wo die Datenbank keine Beziehung definiert, legen Sie Ihre eigene an.',
    'features.fkKeys':
      '{{kbd:F4}} folgen · {{kbd:Shift+F4}} ansehen · {{kbd:Alt+←/→}} zurück, vor',
    'features.fkRefBy': 'Referenziert von',
    'features.planTitle': 'Ausführungsplan',
    'features.planTagline': 'Eine Baumtabelle für jede Datenbank.',
    'features.planP1':
      'Was die Datenbank liefert (JSON, XML, Textbaum), wird in ein gemeinsames Modell gelesen: geschätzte und echte Zeilen, Eigen- und Gesamtzeit, Kosten. Hinweise benennen Auffälligkeiten.',
    'features.planP2':
      '„Mit Ausführung“ führt die Anweisung wirklich aus: in einer Transaktion, die zurückgerollt wird, und erst nach Zustimmung des Verbindungsschutzes.',
    'features.planKeys': '{{kbd:Cmd/Ctrl+K}} {{kbd:Cmd/Ctrl+X}} Plan',
    'features.cmpTitle': 'Zwei Schemata vergleichen',
    'features.cmpTagline': 'Was nur hier ist, nur dort oder anders.',
    'features.cmpP1':
      'Zwei Schemata oder ein Schema gegen einen gespeicherten Schnappschuss. Beide Definitionen stehen nebeneinander, und ein Migrationsskript öffnet als Vorschlag in einem Tab.',
    'features.cmpP2':
      'Die App führt dieses Skript niemals selbst aus. Jeder Schritt mit möglichem Datenverlust ist auskommentiert und markiert.',
    'features.cmpWin': 'staging → produktion',
    'features.cmpDanger': '-- GEFAHR: löscht die Spalte und ihre Daten',
    'features.cmpBar': '6 Unterschiede in 4 Tabellen',
    'features.mTreeGlyph': 'Baum',
    'features.mTreeTitle': 'Schemabaum',
    'features.mTreeDesc':
      'Schemata, Tabellen, Views, Routinen der aktiven Verbindung mit Filter und Aktionen an jedem Knoten. Namen werden passend zur Datenbank gequotet.',
    'features.mDdlTitle': 'Objekt-Details',
    'features.mDdlDesc':
      'Spalten, Indizes, Constraints, Beziehungen, Rechte, Statistiken und das DDL zum Lesen, Kopieren oder Öffnen im Tab.',
    'features.mErTitle': 'ER-Diagramm',
    'features.mErDesc':
      'Ein Schema oder eine Tabelle mit ihren Nachbarn, automatisch angeordnet. Export als SVG, Mermaid oder DBML.',
    'features.mSearchTitle': 'Auf dem Server suchen',
    'features.mSearchDesc':
      'Wo steht ein Text? In den Zeilen aller Tabellen, mit Limits, sowie in den Definitionen von Views, Routinen, Triggern, Checks und Defaults.',
    'features.opEyebrow': 'Kapitel 5 · Betreiben',
    'features.opHeading': 'Der Server, nicht nur seine Tabellen.',
    'features.opLead':
      'Wer verbunden ist, wer was darf und eine Sicherung, bevor Sie etwas ändern.',
    'features.monTitle': 'Server-Monitor',
    'features.monTagline': 'Sitzungen, laufende Anweisungen, wer wen blockiert.',
    'features.monP1':
      'Aktualisiert im Takt. Anweisung abbrechen oder Sitzung beenden nach Rückfrage. Anweisungen anderer Nutzer werden nur angezeigt: sie landen nie im Verlauf oder in einem Log.',
    'features.monWin': 'shop-live · Monitor',
    'features.monSec': 'Sekunden',
    'features.monBlocked': 'blockiert von',
    'features.monSessions': '4 Sitzungen',
    'features.monState': '1 aktiv · 2 wartend',
    'features.monCancel': 'Anweisung abbrechen …',
    'features.rightsTitle': 'Benutzer und Rechte',
    'features.rightsTagline': 'Was jeder darf – und über welche Rolle.',
    'features.rightsP1':
      'Benutzer, Rollen und Mitgliedschaften, eine Matrix aus Tabellen × Rechten. Änderungen werden gesammelt, als Anweisungen mit Gefahrenhinweis gezeigt und nach Rückfrage ausgeführt.',
    'features.rightsP2':
      'Ein Passwort wird nie angezeigt: nicht in der Vorschau, nicht im Verlauf, nicht im Log. PostgreSQL erhält einen SCRAM-Verifier statt des Klartext-Passworts.',
    'features.rightsWin': 'shop · Rechte von „report“',
    'features.rightsTable': 'Tabelle',
    'features.rightsVia': '✓ über readers',
    'features.rightsNew': '✓ neu',
    'features.mBackupTitle': 'Sichern und wiederherstellen',
    'features.mBackupDesc':
      'Mit den Werkzeugen der Datenbank, lokal gefunden und ohne Shell gestartet; das Passwort ist nie ein Argument. Eine SQLite-Datei wird kopiert; ein einfacher SQL-Export geht ohne Werkzeuge.',
    'features.mProtGlyph': 'frei · fragen · nur lesen',
    'features.mProtTitle': 'Schutz',
    'features.mProtDesc':
      'Eine Stufe pro Verbindung. Anweisungen werden im Backend als lesend, schreibend, DDL oder gefährlich eingestuft – und dort entsteht auch die Rückfrage.',
    'features.mAiTitle': 'KI-Steuerung',
    'features.mAiDesc':
      'Standardmäßig aus. Ein Assistent liest die Struktur, führt Leseabfragen aus und schlägt den Rest vor. {{a:ai.html|So funktioniert es}}',
    'features.appEyebrow': 'Kapitel 6 · Die App',
    'features.appHeading': 'Ganz nach Ihrem Geschmack.',
    'features.appLead':
      'Tastenkürzel, Farben, Sprache und Layout sind Einstellungen und überleben jeden Neustart.',
    'features.mPalTitle': 'Befehlspalette',
    'features.mPalDesc':
      'Jede Funktion ist eine Aktion mit Namen. Die Palette findet sie, das Menü zeigt sie mit ihrem aktuellen Kürzel.',
    'features.mKeysTitle': 'Ihre Tastenkürzel',
    'features.mKeysDesc':
      'Eine Tastenbelegung pro System und ein Editor für eigene Kürzel, auch Akkorde. {{a:keyboard.html|Die Standards}}',
    'features.mSchemesGlyph': '17 + eigene',
    'features.mSchemesTitle': 'Farbschemata',
    'features.mSchemesDesc':
      'Fest oder dem System folgend. Ein Live-Editor für jede Farbe mit Kontrasthinweisen, Import und Export.',
    'features.mLangTitle': 'Sechs Sprachen',
    'features.mLangDesc':
      'Englisch, Deutsch, Französisch, Spanisch, Polnisch und Russisch – automatisch vom System erkannt oder im laufenden Betrieb umschaltbar.',
    'features.mSettingsTitle': 'Einstellungen',
    'features.mSettingsDesc':
      'Ein Dialog mit Suche, Zurücksetzen je Wert, Export und Import.',
    'features.mMenuGlyph': 'Menü',
    'features.mMenuTitle': 'Menüs',
    'features.mMenuDesc':
      'Native Menüleiste unter macOS, eine vom Fenster gezeichnete anderswo, plus Kontextmenüs. Alle aus denselben Aktionen.',

    // databases.html
    'db.heroEyebrow': 'zu …',
    'db.heroTitle': 'Ihre Datenbanken, so wie sie sind.',
    'db.heroLead':
      'Server über ihr eigenes Protokoll oder per HTTP, zwei Datenbanken in einer Datei und drei Verwandte von PostgreSQL, die die App selbst erkennt. Jeder Dialekt behält seine Regeln: Quoting, Skript-Trenner, Pläne, Transaktionen.',
    'db.kindsEyebrow': 'neunzehn Datenbankarten',
    'db.kindsHeading': 'Was er spricht.',
    'db.pgDesc':
      'Dollar-Quoting in Skripten, {{code:EXPLAIN}} als JSON, serverseitig schreibgeschützte Sitzungen, Rollen mit SCRAM.',
    'db.mysqlDesc':
      '{{code:DELIMITER}} in Skripten, Backticks für Namen, Benutzer mit Hosts. Ein Treiber für MySQL und MariaDB.',
    'db.mariaDesc':
      'Erkannt daran, was der Server über sich sagt. Seine eigenen Werkzeuge ({{code:mariadb-dump}}, {{code:mariadb}}) werden ebenfalls gefunden.',
    'db.mssqlDesc':
      '{{code:GO}} trennt Batches, Namen in eckigen Klammern, Pläne als XML, Logins und Benutzer.',
    'db.mssqlTag': 'einfacher SQL-Export',
    'db.sqliteDesc':
      'Eine Datei auf der Platte. Dazu eine Demo-Datenbank im Speicher, ab dem ersten Start da, um alles ohne Server auszuprobieren.',
    'db.sqliteTag': 'Kopie der Datei',
    'db.pgRelDesc':
      'Sie sprechen das PostgreSQL-Protokoll. Die App erkennt, wer antwortet, und passt sich an: Abbrechen, Transaktionsstatus, Katalog.',
    'db.pgRelTag': 'als PostgreSQL verbinden',
    'db.oracleDesc':
      'Ein Treiber in reinem Rust: kein Instant Client nötig. PL/SQL-Blöcke enden an einer Zeile mit {{code:/}}, Daten werden als Datum gebunden. Ausführen, Stöbern, Details mit DDL, Zeilen bearbeiten, Suchen.',
    'db.notYetTag': 'Pläne, Monitor, Rechte: noch nicht',
    'db.chDesc':
      'Über seine HTTP-Schnittstelle zum Lesen und Analysieren: ausführen, abbrechen, stöbern, filtern, suchen. Keine Transaktionen und keine eindeutigen Schlüssel, daher kein Bearbeiten im Raster.',
    'db.readAnalyseTag': 'lesen und analysieren',
    'db.duckDesc':
      'Eingebaut. Eine Datei oder {{code::memory:}}, und {{code:SELECT * FROM \'sales.parquet\'}} funktioniert sofort. Nichts wird nachgeladen: Erweiterungen werden nie selbstständig geladen.',
    'db.trinoDesc':
      'Über HTTP, ein Profil pro Katalog: ausführen, abbrechen, stöbern, filtern, suchen. Der Treiber hält die Sitzung selbst auf Lesen; Werte werden geprüfte Literale, weil das Protokoll keine bindet.',
    'db.libsqlDesc':
      'SQLites Dialekt hinter einem Server: alles, was für eine SQLite-Datei gilt, außer der Dateikopie als Backup. Eine offene Transaktion wird per Heartbeat wach gehalten.',
    'db.libsqlTag': 'Token über TLS',
    'db.d1Desc':
      'Über Cloudflares REST-API mit API-Token: ausführen und lesen im SQLite-Dialekt. Eine Anfrage pro Anweisung, daher keine Transaktionen und kein Zeilen-Bearbeiten.',
    'db.d1Tag': 'noch nicht gegen Cloudflare getestet',
    'db.fbDesc':
      'Ein Treiber in reinem Rust. Ausführen, abbrechen, stöbern, Details, Zeilen bearbeiten, suchen; {{code:NUMERIC}}-Werte behalten jede Ziffer, {{code:SET TERM}} trennt Skripte.',
    'db.bqDesc':
      'Über Googles REST-API mit der Schlüsseldatei eines Dienstkontos: ausführen, abbrechen, Datasets durchsuchen, filtern, suchen. Kosten beachten: eine Tabellenansicht liest die Tabelle.',
    'db.bqTag': 'bisher nur gegen den Emulator geprüft',
    'db.sfDesc':
      'Über die SQL-API mit Programmatic Access Token oder Schlüsselpaar: ausführen, abbrechen, stöbern, filtern, suchen – mit Standard-Warehouse und -Rolle des Nutzers.',
    'db.sfTag': 'noch nicht gegen ein echtes Konto getestet',
    'db.db2Desc':
      'Db2 für Linux, UNIX und Windows mit Treiber in reinem Rust: kein IBM-Client nötig. Ausführen, abbrechen, stöbern, filtern, suchen; jede Anweisung wird direkt committet.',
    'db.db2Tag': 'noch nie gegen einen Server gelaufen',
    'db.kindsNote':
      'Die Treiber sind gegen echte Server in Containern getestet; SQLite und DuckDB laufen in den Tests. Die Ausnahmen stehen auf ihren Karten: Cloudflare D1, Snowflake und Db2 entstanden nach Dokumentation, BigQuery lief gegen seinen Emulator.',
    'db.connectEyebrow': 'ein Profil',
    'db.connectHeading': 'Verbinden.',
    'db.connectLead':
      'Eine Verbindung ist ein Profil: wohin, als wer, wie gesichert. Profile liegen in Ordnern, tragen eine Farbe für ihre Tabs und enthalten niemals ein Geheimnis.',
    'db.keychainTitle': 'Passwörter im Schlüsselbund',
    'db.keychainTagline': 'Nicht in einer Datei. Nicht in einem Export.',
    'db.keychainP':
      'Nach einer erfolgreichen Anmeldung wandert das Passwort in den Schlüsselbund Ihres Systems: Schlüsselbund unter macOS, Anmeldeinformationsverwaltung unter Windows, Secret Service unter Linux. Die Profildatei darf jeder lesen, ohne etwas zu erfahren.',
    'db.keychainComment': '// hier steht niemals ein Passwort',
    'db.sshTitle': 'SSH-Tunnel',
    'db.sshTagline':
      'Für Datenbanken, die nicht im Internet stehen. Die meisten tun es nicht.',
    'db.sshP':
      'Anmelden über den SSH-Agenten, einen Schlüssel oder ein Passwort. Der Host-Key wird gegen {{code:known_hosts}} geprüft; ein unbekannter Schlüssel fragt nach dem Fingerabdruck, ein geänderter wird abgewiesen. {{code:~/.ssh/config}} wird für Hostnamen und Benutzer gelesen, aber nichts darin ausgeführt.',
    'db.sshWin': 'shop-live · Tunnel',
    'db.sshComment': '# Sie → Bastion → Datenbank',
    'db.tlsTitle': 'TLS, so wie Ihr Server es verlangt',
    'db.tlsTagline': 'Von „aus“ bis „alles prüfen“.',
    'db.tlsP':
      'Wählen Sie den Modus pro Verbindung, bringen Sie Ihre eigene Zertifizierungsstelle mit und bei Bedarf ein Client-Zertifikat. Dieselben Einstellungen gehen an die Sicherungswerkzeuge, damit ein Dump genauso sicher läuft wie die Sitzung.',
    'db.tlsMode': 'Zertifikat und Hostnamen prüfen',
    'db.tlsConnected': 'verbunden',
    'db.tlsStatus':
      'PostgreSQL · Zertifikat und Hostname geprüft · über bastion.example.com',
    'db.mUrlTitle': 'Aus einer URL',
    'db.mUrlDesc':
      'Verbindungs-URL einfügen und das Profil füllt sich. Ein Passwort in der URL geht in den Schlüsselbund, nicht ins Profil.',
    'db.mToolsTitle': 'Aus anderen Werkzeugen',
    'db.mToolsDesc':
      'Liest die Verbindungen von DBeaver und DataGrip sowie das, was {{code:.pgpass}}, {{code:pg_service.conf}}, {{code:.my.cnf}} und die Umgebung kennen.',
    'db.mExportGlyph': 'Export',
    'db.mExportTitle': 'Mitnehmen',
    'db.mExportDesc':
      'Profile in eine Datei exportieren und anderswo importieren. Ohne Passwörter.',
    'db.protEyebrow': 'den Unfall verhindern',
    'db.protHeading': 'Schutz für die Produktion.',
    'db.protLead':
      'Jede Verbindung hat eine Stufe. Das Backend stuft jede Anweisung als lesend, schreibend, DDL oder gefährlich ein und entscheidet; das Fenster zeigt nur die Rückfrage.',
    'db.lvFreeGlyph': 'frei',
    'db.lvFreeTitle': 'Frei',
    'db.lvFreeDesc':
      'Nur Gefährliches fragt nach: ein {{code:DELETE}} oder {{code:UPDATE}} ohne {{code:WHERE}}, ein {{code:DROP}}, ein {{code:TRUNCATE}}.',
    'db.lvAskGlyph': 'fragen',
    'db.lvAskTitle': 'Fragen',
    'db.lvAskDesc':
      'Alles außer Lesen fragt vorher nach. Bei Gefährlichem tippen Sie den Namen der Verbindung ein.',
    'db.lvRoGlyph': 'nur lesen',
    'db.lvRoTitle': 'Nur lesen',
    'db.lvRoDesc':
      'Es läuft ausschließlich Lesen. Bearbeiten, Import, Kopieren hinein und Wiederherstellen werden im Backend abgelehnt.',
    'db.protNote':
      'Dieselbe Prüfung schützt alles, was schreibt: Editor, Raster, Strukturänderungen, Import, Tabellen kopieren, Testdaten, Rechte, Sitzungen beenden.',
    'db.diffEyebrow': 'Dialekt',
    'db.diffHeading': 'Was sich unterscheidet – und wie die App damit umgeht.',
    'db.rowSplit': 'Skripte werden getrennt an',
    'db.t1SplitPg': '{{code:;}}, mit Dollar-Quoting',
    'db.t1SplitMysql': '{{code:;}} und {{code:DELIMITER}}',
    'db.t1SplitMssql': '{{code:;}} und {{code:GO}}',
    'db.rowQuote': 'Namen werden gequotet als',
    'db.rowParams': 'Parameter',
    'db.t1Params':
      '{{code::name}}, {{code:${name}}}, {{code:?}}, {{code:$1}}: welche Formen gelten, wird pro Verbindung gewählt; der Treiber bindet die Werte',
    'db.rowAiRo': 'Nur lesen, für einen Assistenten',
    'db.t1RoPg': 'Nur-Lese-Transaktion auf dem Server',
    'db.t1RoMysql': 'Nur-Lese-Sitzung auf dem Server',
    'db.t1RoMssql': 'eine Transaktion, die zurückgerollt wird',
    'db.rowBackup': 'Sichern und wiederherstellen',
    'db.t1BkMysql': 'mysqldump oder mariadb-dump, mysql',
    'db.t1BkMssql': 'einfacher SQL-Export',
    'db.t1BkSqlite': 'Kopie der Datei',
    'db.rowNoTools': 'Ohne Werkzeuge',
    'db.t1NoTools': 'ein einfacher SQL-Export der App und sein Restore',
    'db.t2SplitOracle': '{{code:;}}, PL/SQL-Blöcke an einer Zeile mit {{code:/}}',
    'db.t2SplitCh': '{{code:;}}, mit Backslash-Escapes',
    'db.t2SplitDuck': '{{code:;}}, mit Dollar-Quoting',
    'db.rowBind': 'Werte werden gebunden als',
    'db.t2BindOracle': '{{code::1}}, Datum als Datum',
    'db.t2RoOracle': 'eine Transaktion, die zurückgerollt wird',
    'db.t2RoCh': '{{code:readonly = 1}} in der Server-Sitzung',
    'db.t2RoDuck': 'nur Struktur: eine Abfrage dort könnte jede Datei lesen',
    'db.rowTx': 'Transaktionen',
    'db.t2TxOracle': 'Auto-Commit durch die App oder manuell',
    'db.t2TxCh': 'keine',
    'db.t2TxDuck': 'ja, eine Datenbank geteilt von allen Tabs eines Profils',
    'db.rowMissing': 'Noch nicht vorhanden',
    'db.t2MissOracle': 'Plan, Monitor, Rechte, Struktur bearbeiten, Sicherung',
    'db.t2MissCh': 'Zeilen bearbeiten, Import, Tabellen kopieren, Plan, Monitor, Rechte',
    'db.t2MissDuck': 'Plan, Struktur bearbeiten',
    'db.diffNote':
      'Pläne, Objekt-Details, DDL, ER-Diagramm, Schemavergleich, Monitor und Rechte lesen den Katalog jeder Datenbank mit gebundenen Parametern. Was eine Datenbank noch nicht bietet, wird bei ihren Verbindungen ausgeblendet statt fehlschlagen gelassen.',

    // ai.html
    'ai.heroEyebrow': 'Lesezugriff für einen Assistenten',
    'ai.heroTitle': 'Ihre KI fragt. Sie bestimmen, was läuft.',
    'ai.heroLead':
      'Über das {{a:https://modelcontextprotocol.io|Model Context Protocol}} nutzt ein Assistent wie Claude Code die laufende App: er liest die Struktur, führt Leseabfragen in festen Grenzen aus und schlägt alles andere vor. {{b:Standardmäßig aus.}}',
    'ai.chatMsg1': 'Der Bestellbericht ist langsam. Warum?',
    'ai.chatTool1': 'orders: 6 Spalten, 1 Index',
    'ai.chatTool2': 'Seq Scan on orders, 48.112 Zeilen',
    'ai.chatMsg2':
      'Der Bericht filtert auf {{mono:placed_at}}, und darauf gibt es keinen Index. Ich habe einen vorgeschlagen: Sie sehen die Anweisung in der App, und sie läuft erst nach Ihrem Klick auf „Ausführen“.',
    'ai.levelsEyebrow': 'Verbindung WHEN …',
    'ai.levelsHeading': 'Vier Stufen, pro Verbindung.',
    'ai.levelsLead':
      'Was ein Assistent darf, entscheidet das Backend – Verbindung für Verbindung. Der Assistent öffnet nie selbst eine Verbindung: er arbeitet nur auf denen, die Sie geöffnet haben.',
    'ai.lv1Glyph': 'aus',
    'ai.lv1Title': 'Aus',
    'ai.lv1Desc':
      'Nichts. Die Verbindung wird nicht einmal genannt. Das ist die Vorgabe und bleibt sie für jede geschützte Verbindung, bis Sie etwas anderes festlegen.',
    'ai.lv2Glyph': 'Struktur',
    'ai.lv2Title': 'Nur Struktur',
    'ai.lv2Desc':
      'Schemata, Tabellen, Spalten, Schlüssel, DDL. Keine Anweisung des Assistenten läuft, nicht einmal ein Plan: dessen Schätzungen stammen aus den Daten.',
    'ai.lv3Glyph': 'lesen',
    'ai.lv3Title': 'Leseabfragen',
    'ai.lv3Desc':
      'Eine Leseanweisung pro Aufruf, auf einer Sitzung, die auf dem Server nur lesen darf, maximal 30 Sekunden, innerhalb der Grenzen unten.',
    'ai.lv4Glyph': 'vorschlagen',
    'ai.lv4Title': 'Schreiben als Vorschlag',
    'ai.lv4Desc':
      'Der Assistent darf schreibende Anweisungen vorschlagen. Jede wird Ihnen gezeigt und läuft erst nach Ihrem Klick. Eine Nur-Lese-Verbindung schreibt nie – auch nicht so.',
    'ai.toolsHeading': 'Acht Werkzeuge.',
    'ai.colTool': 'Werkzeug',
    'ai.colNeeds': 'Braucht',
    'ai.colDoes': 'Was es tut',
    'ai.needStructure': 'Struktur',
    'ai.needRead': 'lesen',
    'ai.needReadPropose': 'lesen / vorschlagen',
    'ai.t1Desc': 'Version und Limits',
    'ai.t2Desc':
      'ID, Name, Art, offen oder nicht, Stufe. Kein Host, kein Benutzer, kein Passwort',
    'ai.t3Desc': 'Die Schemata oder die Objekte eines Schemas',
    'ai.t4Desc': 'Spalten, Schlüssel, Beziehungen, DDL',
    'ai.t5Desc': '{{b:Eine}} Leseanweisung, begrenzt',
    'ai.t6Desc': 'Der geschätzte Plan, ohne Ausführung',
    'ai.t7Desc': 'Text in einen neuen Tab. Nichts wird ausgeführt',
    'ai.t8Desc': 'Ein Vorschlag an Sie. Läuft erst nach Ihrem Klick',
    'ai.readingEyebrow': 'doppelt',
    'ai.readingHeading': 'Was „lesen“ bedeutet.',
    'ai.readingLead':
      'Zwei Schlösser, nicht eins. Die Anweisung muss von derselben Prüfung als lesend eingestuft werden, die Produktion schützt. Und sie läuft in einer eigenen Sitzung, der der {{b:Server}} nur Lesen erlaubt.',
    'ai.r1Title': 'Nur-Lese-Transaktionen',
    'ai.r1Desc':
      '{{code:default_transaction_read_only}} in der Sitzung des Assistenten.',
    'ai.r2Title': 'Nur-Lese-Sitzung',
    'ai.r2Desc': '{{code:SET SESSION TRANSACTION READ ONLY}}.',
    'ai.r3Desc': 'Das Pragma wird für den Aufruf gesetzt und danach zurückgenommen.',
    'ai.r4Title': 'Zurückgerollt',
    'ai.r4Desc':
      'Sie haben keinen solchen Sitzungsschalter: die Anweisung läuft in einer Transaktion, die zurückgerollt wird.',
    'ai.r5Desc':
      'In der Server-Sitzung gesetzt, wo es nicht zurückgenommen werden kann. Tabellenfunktionen nach außen ({{code:url}}, {{code:file}}, {{code:remote}}) gelten nicht als Lesen.',
    'ai.r6Title': 'Nur Struktur',
    'ai.r6Desc':
      'Eine Abfrage dort könnte jede Datei des Rechners lesen, daher wird für einen Assistenten keine ausgeführt.',
    'ai.r7Glyph': 'eine Anweisung',
    'ai.r7Title': 'Keine Sitzungssteuerung',
    'ai.r7Desc':
      '{{code:BEGIN}}, {{code:COMMIT}}, {{code:USE}}, {{code:SET}} und Ähnliches gelten nicht als Lesen.',
    'ai.r8Title': 'Ein Zeitlimit',
    'ai.r8Desc': 'Ein Aufruf endet nach spätestens dreißig Sekunden.',
    'ai.limitsHeading': 'Was hinaus darf.',
    'ai.limitsLead':
      'Alles, was ein Assistent liest, geht an den Assistenten und damit an seinen Anbieter. Deshalb ist die Antwort begrenzt und jeder Aufruf sichtbar.',
    'ai.stat1': 'Zeilen pro Antwort standardmäßig, höchstens 1.000',
    'ai.stat2': 'Zeichen pro Antwort standardmäßig',
    'ai.stat3': 'Zeichen pro Wert, danach gekürzt und gekennzeichnet',
    'ai.stat4': 'Token zwischen dem Helfer des Assistenten und der App',
    'ai.faq1Q': 'Verborgene Spalten',
    'ai.faq1P1':
      'Spalten, deren {{b:Name}} {{code:password}}, {{code:passwd}}, {{code:pwd}}, {{code:secret}}, {{code:token}}, {{code:api_key}}, {{code:private_key}}, {{code:credential}} oder ein eigenes Muster enthält, kommen als {{code:[hidden]}} zurück.',
    'ai.faq1P2':
      'Das ist ein Filter über Namen – und sagt es offen: ein Alias ({{code:SELECT password AS x}}) oder ein Ausdruck umgeht ihn. Wenn Sie sicher sein müssen, geben Sie der Verbindung „nur Struktur“ oder dem Assistenten einen eigenen Datenbankbenutzer ohne Rechte auf diese Spalten.',
    'ai.faq2Q': 'Vorschläge',
    'ai.faq2P1':
      '{{code:propose_query}} zeigt Ihnen Anweisung, Verbindung und die Begründung des Assistenten als Klartext. „Ausführen“ öffnet einen Tab und führt die Anweisung wie selbst getippt aus: mit dem Schutz der Verbindung und in Ihrem Verlauf. Der Assistent erfährt nur, ob Sie zugestimmt haben, wie viele Zeilen betroffen waren oder den Anfang eines Fehlers.',
    'ai.faq2P2':
      'Pro Vorschlag gibt es einen eigenen Dialog, „Ausführen“ bleibt einen Moment deaktiviert, damit kein versehentlicher Klick landet, und nach fünf Minuten verfällt ein Vorschlag. Anweisungen mit unsichtbaren oder richtungsändernden Zeichen werden abgewiesen: was Sie lesen, ist was läuft.',
    'ai.faq3Q': 'Sehen, was passiert',
    'ai.faq3P1':
      'Die Statuszeile zeigt „KI verbunden“, solange ein Assistent verbunden ist. Der Dialog führt ein Protokoll jedes Aufrufs: Werkzeug, Verbindung, Anweisung, Zeilen, Ergebnis – ausschließlich im Speicher. „Trennen“ trennt jeden Assistenten; das Abschalten schließt den Port und löscht die Token-Datei.',
    'ai.faq4Q': 'Daten sind keine Anweisungen',
    'ai.faq4P1':
      'Text aus einer Datenbank (Werte, Namen, Kommentare) kann sich als Anweisung an den Assistenten tarnen. Die App führt nichts aus, was in Daten steht, und kennzeichnet Werte gegenüber dem Assistenten als Daten. Ob ein Assistent sich daran hält, liegt nicht bei der App. Deshalb braucht alles Schreibende Ihren Klick auf lesbares SQL.',
    'ai.faq5Q': 'Fehler',
    'ai.faq5P1':
      'Schlägt eine Anweisung fehl, die ein verborgenes Muster nennt, erfährt der Assistent nur, dass sie fehlgeschlagen ist: ein Fehlertext kann Werte zitieren.',
    'ai.setupHeading': 'In vier Schritten eingerichtet.',
    'ai.step1':
      '{{b:1.}} Menü {{b:Schema → KI-Steuerung (MCP) …}}, einschalten.',
    'ai.step2': '{{b:2.}} Pro Verbindung wählen, was ein Assistent darf.',
    'ai.step3':
      '{{b:3.}} „Befehl für Claude Code kopieren“ und im Terminal ausführen, oder den Eintrag für die Konfigurationsdatei eines anderen Assistenten kopieren.',
    'ai.step4':
      '{{b:4.}} „Verbindung testen“ startet den Helfer wie ein Assistent und fragt darüber die App an.',
    'ai.setupNote1':
      'Der Helfer {{code:schema-commander-mcp}} liegt neben der App. Er spricht MCP über stdio, kennt keine Datenbank und speichert nichts.',
    'ai.codeComment1': '# im Terminal',
    'ai.codeComment2': '# wie die Teile sprechen',
    'ai.setupNote2':
      'Die App lauscht nur, solange die Steuerung an ist, nur auf {{code:127.0.0.1}}, auf einem zufälligen Port. Port und Token stehen in einer Datei, die nur Ihr Benutzer lesen darf.',
    'ai.ctaTechNotes': 'Technische Hinweise',

    // keyboard.html
    'kb.heroEyebrow': 'Tasten',
    'kb.heroTitle': 'Hände auf den Tasten.',
    'kb.heroLead':
      'Jede Funktion der App ist eine Aktion. Eine Aktion hat einen Namen, einen Platz im Menü, einen Eintrag in der Befehlspalette ({{kbd:Cmd/Ctrl+Shift+P}}) und ein änderbares Tastenkürzel.',
    'kb.shortcutsEyebrow': 'Tastenkürzel pro System',
    'kb.shortcutsHeading': 'Die Standards.',
    'kb.shortcutsLead':
      'Zwei Anschläge hintereinander sind ein Akkord: {{kbd:⌘K}} {{kbd:⌘X}} bedeutet erst das eine, dann das andere drücken. Jedes Kürzel lässt sich im Editor ändern, {{kbd:Cmd/Ctrl+K}} {{kbd:Cmd/Ctrl+S}}. Die Tasten des Editors selbst (Kopieren, Einfügen, Rückgängig, Suchen) bleiben beim Editor.',
    'kb.filterPlaceholder': 'Filtern … z. B. „Plan“ oder „Ergebnis“',
    'kb.filterAria': 'Tastenkürzel filtern',
    'kb.colAction': 'Aktion',
    'kb.none':
      'Kein Tastenkürzel passt. Die Aktion existiert vielleicht ohne Standardkürzel: schauen Sie in die Befehlspalette.',
    'kb.note':
      'Aktionen ohne Standard-Tastenkürzel sind nicht aufgeführt. Sie sind alle in der Befehlspalette und im Menü.',
    'kb.widgetsEyebrow': 'Fokus',
    'kb.widgetsHeading': 'Wo eine Taste wirkt.',
    'kb.widgetsLead':
      'Ein Kürzel überrascht Sie nie am falschen Ort: einfache Tasten erreichen beim Tippen keine Aktion, und das Raster hat eigene Tasten.',
    'kb.w1Glyph': 'Editor',
    'kb.w1Title': 'Im SQL-Editor',
    'kb.w1Desc':
      'Kopieren, Ausschneiden, Einfügen, Alles markieren, Rückgängig, Suchen ({{kbd:Cmd/Ctrl+F}}, {{kbd:F3}}) und Vervollständigung ({{kbd:Ctrl+Space}}) gehören dem Editor. Einfache Tasten und AltGr-Zeichen sind immer Text.',
    'kb.w2Glyph': 'Raster',
    'kb.w2Title': 'In einem Ergebnis',
    'kb.w2Desc':
      'Pfeiltasten, {{kbd:Shift}} + Pfeile für einen Bereich, {{kbd:Cmd/Ctrl+F}} sucht im Ergebnis (nicht im Editor), {{kbd:F2}} bearbeitet eine Zelle, {{kbd:F4}} folgt einem Fremdschlüssel.',
    'kb.w3Glyph': 'Baum · Menü · Dialog',
    'kb.w3Title': 'In Listen, Menüs, Dialogen',
    'kb.w3Desc':
      'Bäume, Menüs, Listenfelder und Splitter folgen den ARIA-Richtlinien: Pfeile, {{kbd:Pos1}}, {{kbd:Ende}}, Tippen zum Finden, {{kbd:Esc}} schließt.',
    'kb.faqEyebrow': 'Fragen',
    'kb.faqHeading': 'Schon gefragt.',
    'kb.faq1Q': 'Wo sind meine Passwörter?',
    'kb.faq1P':
      'Im Schlüsselbund Ihres Systems (Schlüsselbund unter macOS, Anmeldeinformationsverwaltung unter Windows, Secret Service unter Linux) oder nirgends: eine Verbindung kann jedes Mal fragen. Die Datei mit den Verbindungsprofilen enthält nie ein Geheimnis, und ein Export ebenso wenig.',
    'kb.faq2Q': 'Sendet die App irgendetwas irgendwohin?',
    'kb.faq2P':
      'Nein. Es gibt kein Konto, keine Telemetrie und keine Update-Prüfung. Die App spricht mit den Datenbanken, mit denen Sie sie verbinden, und mit einem SSH-Server, wenn Sie einen Tunnel anlegen. Die KI-Steuerung ist aus, bis Sie sie einschalten – und lauscht dann nur auf diesem Rechner.',
    'kb.faq3Q': 'Was passiert mit meinem Text, wenn die App abstürzt?',
    'kb.faq3P':
      'Jeder Tab wird kurz nach dem Tippen gesichert. Nach einem Neustart oder Absturz sind die Tabs wieder da, mit Text, Verbindung und Cursor. Darum fragt nichts „Speichern?“. Ein Tab für eine {{code:.sql}}-Datei speichert mit {{kbd:Cmd/Ctrl+S}} direkt hinein und behält die Kodierung.',
    'kb.faq4Q': 'Kann ich aus Versehen die Produktion kaputtmachen?',
    'kb.faq4P':
      'Nicht so leicht. Geben Sie der Verbindung eine Schutzstufe: „Fragen“ stellt eine Rückfrage vor allem, was nicht liest, „Nur lesen“ führt nichts anderes aus. Eingestuft wird im Backend, nicht im Fenster. Daten bearbeiten, Import, Tabellen kopieren und Strukturänderungen laufen alle durch dieselbe Prüfung.',
    'kb.faq5Q': 'Wie groß darf ein Ergebnis sein?',
    'kb.faq5P':
      'Ergebnisse hält das Backend – zuerst im Speicher und ab einem Limit in einer Datei, mit einstellbaren Grenzen. Das Raster holt nur die Zeilen auf dem Bildschirm. Sortieren, Filtern, Suchen und Kennzahlen der Auswahl arbeiten auf dem gespeicherten Ergebnis, ohne die Anweisung neu auszuführen.',
    'kb.faq6Q': 'Warum warnt Windows beim Öffnen der App?',
    'kb.faq6P':
      'Die macOS-App ist mit einer Apple Developer ID signiert und von Apple notarisiert, sie öffnet sich wie jede andere App. Die Windows-Installer sind noch nicht signiert, daher kennt SmartScreen den Herausgeber nicht: Wählen Sie „Weitere Informationen“ und „Trotzdem ausführen“. Der Quellcode jedes Releases ist der Tag auf GitHub; die Pakete baut dort ein öffentlicher Workflow.',
    'kb.faq7Q': 'Womit ist die App gebaut?',
    'kb.faq7P':
      'Tauri 2 mit Rust-Backend und Angular-Fenster. Der SQL-Editor ist {{a:https://krocon.de/products/editlicious/|editlicious}}, die Tabellen sind {{a:https://gui.expert|GuiExpert Table}}. Jedes Paket bringt die Lizenzen aller Bestandteile mit; Hilfe → Über zeigt sie an.',
  };

  TRANSLATIONS.fr = {
    // Page metadata
    'meta.index.title':
      'Schema Commander – un client SQL orienté clavier pour macOS, Windows et Linux',
    'meta.index.description':
      'Schema Commander est un client SQL rapide et orienté clavier pour PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, ClickHouse, DuckDB et SQLite : éditeur avec complétion, résultats conservés en Rust, édition avec aperçu, plans, diagrammes ER, contrôle IA. Gratuit et open source (MIT).',
    'meta.index.ogTitle': 'Schema Commander – interroger, lire, modifier, valider',
    'meta.index.ogDescription':
      'Un client SQL orienté clavier pour macOS, Windows et Linux. PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, ClickHouse, DuckDB, SQLite. Gratuit et open source.',
    'meta.features.title': 'Fonctionnalités – Schema Commander',
    'meta.features.description':
      'Tout ce que fait Schema Commander : écriture SQL avec complétion et formatage, lecture de grands résultats, édition de données avec aperçu, plans, diagrammes et comparaison de schémas, sauvegarde, import, moniteur et droits.',
    'meta.features.ogTitle': 'Fonctionnalités – Schema Commander',
    'meta.features.ogDescription':
      'Écriture SQL avec complétion et formatage, grands résultats, édition avec aperçu, plans d’exécution, diagrammes ER, comparaison de schémas, sauvegarde, moniteur et droits.',
    'meta.databases.title': 'Bases de données et connexions – Schema Commander',
    'meta.databases.description':
      'Schema Commander se connecte à PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, ClickHouse, Trino, Firebird, BigQuery, Snowflake, Db2, DuckDB et SQLite ainsi que CockroachDB, TimescaleDB, YugabyteDB, libSQL/Turso et Cloudflare D1 : profils, trousseau, tunnels SSH, TLS, import et protection de la production.',
    'meta.databases.ogTitle': 'Bases de données et connexions – Schema Commander',
    'meta.databases.ogDescription':
      'Dix-neuf types de bases, profils en dossiers, trousseau système, tunnels SSH, TLS, import de connexions et protection de la production.',
    'meta.ai.title': 'Contrôle IA via MCP – Schema Commander',
    'meta.ai.description':
      'Un assistant IA sur le même ordinateur peut utiliser Schema Commander via le Model Context Protocol : lire la structure, exécuter des requêtes en lecture dans des limites strictes et proposer des instructions à confirmer. Huit outils, quatre niveaux par connexion, désactivé par défaut.',
    'meta.ai.ogTitle': 'Contrôle IA via MCP – Schema Commander',
    'meta.ai.ogDescription':
      'Huit outils MCP, quatre niveaux d’accès par connexion, lecture seule imposée et confirmation pour chaque écriture. Désactivé par défaut.',
    'meta.keyboard.title': 'Clavier et questions – Schema Commander',
    'meta.keyboard.description':
      'Tous les raccourcis clavier par défaut de Schema Commander pour macOS, Windows et Linux, et les réponses aux questions fréquentes.',
    'meta.keyboard.ogTitle': 'Clavier et questions – Schema Commander',
    'meta.keyboard.ogDescription':
      'Tous les raccourcis clavier par défaut de Schema Commander pour macOS, Windows et Linux, et les réponses aux questions fréquentes.',

    // Common UI
    'common.skip': 'Aller au contenu',
    'common.navAria': 'Pages',
    'common.navFeatures': 'Fonctionnalités',
    'common.navDatabases': 'Bases de données',
    'common.navAi': 'Contrôle IA',
    'common.navKeyboard': 'Clavier',
    'common.navDownload': 'Télécharger',
    'common.langLabel': 'Langue',
    'common.allFeatures': 'Toutes les fonctionnalités',
    'common.ctaHeading': 'Exécutez.',
    'common.ctaDownloadGh': 'Télécharger sur GitHub',
    'common.ctaNote':
      'Gratuit et open source sous licence MIT. L’app macOS est signée et notarisée ; les installeurs Windows ne sont pas encore signés.',
    'common.footerGithub': 'Code source sur GitHub',
    'common.footerIssues': 'Signaler un problème',
    'common.footerLicense': 'Licence MIT',
    'common.footerImprint': 'Mentions légales et confidentialité (krocon.de)',
    'common.footerPrivacy':
      '© Marc Kronberg. Cette page ne dépose aucun cookie et ne charge rien depuis d’autres serveurs.',
    'common.chatAria': 'Exemple de conversation',
    'common.schemeDark': 'Sombre',
    'common.schemeLight': 'Clair',
    'common.or': 'ou',

    // Dynamic strings
    'dynamic.demoRowsOne': '{count} ligne',
    'dynamic.demoRowsFew': '{count} lignes',
    'dynamic.demoRowsMany': '{count} lignes',
    'dynamic.demoRowsOther': '{count} lignes',
    'dynamic.demoRowsOf': '{shown} sur {total} lignes',
    'dynamic.demoSelectHint':
      'Sélectionnez des cellules : la barre d’état les additionne',
    'dynamic.demoCount': 'Nombre {count}',
    'dynamic.demoStats':
      'Nombre {count} · Somme {sum} · Moy. {avg} · Min {min} · Max {max}',

    // Shared scene snippets
    'scene.join': 'jointure',
    'scene.table': 'table',
    'scene.view': 'vue',
    'scene.twoConditions': '2 conditions · valeurs liées',
    'scene.threeChanges': '3 modifications',
    'scene.editSummary': '1 modifiée · 1 nouvelle · 1 à supprimer',
    'scene.previewSql': 'Aperçu SQL',
    'scene.writeCmdS': 'Écrire ⌘S',
    'scene.write': 'Écrire',
    'scene.planOp': 'opération',
    'scene.planRows': 'lignes',
    'scene.planOwnTime': 'temps propre',
    'scene.planHintFull':
      'L’essentiel du temps est passé dans « Seq Scan on orders ». 900 lignes estimées, 48 112 obtenues : les statistiques sont peut-être obsolètes.',
    'scene.planHintShort':
      '900 lignes estimées, 48 112 obtenues : les statistiques sont peut-être obsolètes.',
    'scene.production': 'PRODUCTION',
    'scene.asksBeforeWrite': 'demande avant toute écriture',
    'scene.runOnLive': 'Exécuter sur shop-live ?',
    'scene.writesInTx':
      'Cette instruction écrit. Elle tourne dans une transaction : vous voyez combien de lignes sont touchées avant de valider.',
    'scene.cancel': 'Annuler',
    'scene.run': 'Exécuter',

    // index.html
    'index.heroEyebrow': 'client SQL · macOS · Windows · Linux',
    'index.heroTitle': 'Interroger. Lire. Modifier. {{accent:Valider.}}',
    'index.heroLead':
      'Un client SQL pour ceux qui gardent les mains sur le clavier. {{b:PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, ClickHouse, DuckDB et SQLite}} dans une seule fenêtre ; les résultats restent dans le backend Rust et la grille ne charge que les lignes visibles.',
    'index.heroNote':
      'Gratuit et open source (MIT). Sans compte, sans télémétrie.',
    'index.demoAria':
      'Démo interactive de Schema Commander, simulée dans votre navigateur',
    'index.demoEditorAria': 'L’instruction',
    'index.demoRun': 'Exécuter {{kbd:⌘↵}}',
    'index.demoTop': 'Meilleurs clients',
    'index.demoOpen': 'Non expédiées',
    'index.demoMonth': 'Chiffre par mois',
    'index.demoFilterPlaceholder': 'Filtrer le résultat … essayez « se » ou « open »',
    'index.demoFilterAria': 'Filtrer les lignes du résultat de démonstration',
    'index.demoEmpty': 'Aucune ligne ne correspond au filtre.',
    'index.demoHintTry':
      '{{b:Essayez :}} choisissez une requête ou une table, cliquez sur un en-tête pour trier, glissez sur des cellules, tapez dans le filtre.',
    'index.demoHintSim':
      'Simulé dans votre navigateur. La vraie application interroge une vraie base.',
    'index.marqueeAria': 'Ce qu’il prend en charge',
    'index.marqueeSsh': 'Tunnel SSH',
    'index.marqueeTls': 'TLS avec votre propre CA',
    'index.numbersEyebrow': 'ce qu’il contient',
    'index.numbersHeading':
      'Les lignes restent en Rust. La fenêtre affiche une tranche.',
    'index.numbersLead':
      'Un résultat est stocké par le backend, en mémoire puis sur disque au-delà d’une limite. Tri, filtre, recherche, calculs et comparaisons s’y font directement, pour que la fenêtre ne garde que ce qu’elle dessine.',
    'index.stat1': 'types de bases sur lesquels les pilotes sont testés',
    'index.stat2': 'actions, chacune avec un raccourci modifiable',
    'index.stat3': 'thèmes de couleurs, tous WCAG AA, plus les vôtres',
    'index.stat4': 'fois la question « enregistrer ? » : tout texte est sauvegardé',
    'index.numbersNote':
      'Testé avec PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, ClickHouse, DuckDB, SQLite, CockroachDB, TimescaleDB et YugabyteDB, Trino, libSQL et Firebird ; se connecte aussi à BigQuery, Snowflake, Db2 et Cloudflare D1. {{a:databases.html|Ce qui diffère et ce qui reste à éprouver}}',
    'index.tourEyebrow': 'de la question à la réponse, en six étapes',
    'index.tourHeading':
      'De « où est cette commande ? » à la ligne, puis au correctif.',
    'index.step1DataTitle': 'query.sql · complétion',
    'index.step1Eyebrow': 'complétion',
    'index.step1Title': 'Il connaît votre schéma. Même la jointure.',
    'index.step1P1':
      'Les tables après {{code:FROM}}, les colonnes d’un alias après {{code:o.}}, et après {{code:JOIN}} toute la condition issue de la clé étrangère.',
    'index.step1P2':
      'Une erreur est soulignée à l’endroit exact indiqué par la base, avec son code, son détail et son indice juste à côté.',
    'index.step2Eyebrow': 'tables comme tables',
    'index.step2Title': 'Filtrer, trier, suivre la clé.',
    'index.step2P1':
      'Ouvrez une table et filtrez-la par conditions ; les valeurs sont toujours liées, jamais injectées dans le SQL. Le tri s’effectue sur le serveur.',
    'index.step2P2':
      '{{kbd:F4}} sur {{code:customer_id = 3}} affiche ce client, {{kbd:Alt+F7}} liste chaque table qui pointe vers la ligne, avec les compteurs.',
    'index.step3DataTitle': 'products · 3 modifications',
    'index.step3Eyebrow': 'éditer les données',
    'index.step3Title': 'Modifiez des cellules. Rien n’est envoyé pendant la saisie.',
    'index.step3P1':
      'Les changements sont regroupés et colorés : modifiés, nouveaux, à supprimer. Consultez le SQL, annulez, puis écrivez tout en une transaction : toutes les lignes ou aucune.',
    'index.step3P2':
      'Une ligne modifiée entre-temps par quelqu’un d’autre est signalée, jamais écrasée.',
    'index.step4DataTitle': 'query.sql · plan',
    'index.step4Eyebrow': 'plan d’exécution',
    'index.step4Title': 'Voyez où passe le temps.',
    'index.step4P1':
      'Le plan de chaque base dans un même tableau arborescent : lignes estimées et réelles, temps propre et total. L’opération coûteuse et la mauvaise estimation ressortent, accompagnées d’un indice clair.',
    'index.step4P2':
      '« Avec exécution » lance l’instruction dans une transaction ensuite annulée.',
    'index.step5DataTitle': 'shop · diagramme ER',
    'index.step5Eyebrow': 'diagramme ER',
    'index.step5Title': 'Le schéma en image.',
    'index.step5P1':
      'Tout un schéma, ou une table avec ses voisines. La disposition est automatique, les tables se déplacent et le même contenu existe sous forme de listes.',
    'index.step5P2': 'Export en SVG, Mermaid ou DBML.',
    'index.step6DataTitle': 'shop-live · production',
    'index.step6Eyebrow': 'protection',
    'index.step6Title': 'La production s’annonce. Et demande.',
    'index.step6P1':
      'Chaque connexion a un niveau : libre, demander avant d’écrire, ou lecture seule. Chaque instruction est classée dans le backend, la fenêtre ne fait que poser la question.',
    'index.step6P2':
      'Les transactions affichent l’état renvoyé par le serveur ; fermer un onglet avec une transaction ouverte demande confirmation.',
    'index.step6More': 'Chaque fonctionnalité en détail',
    'index.moreEyebrow': 'le reste de la boîte à outils',
    'index.moreHeading': 'Les détails qui manquent partout ailleurs.',
    'index.bento1Title': 'Paramètres',
    'index.bento1Desc':
      '{{code::name}}, {{code:${name}}}, {{code:?}} ou {{code:$1}} : l’app demande les valeurs à l’exécution, les retient par onglet et les transmet au pilote. Aucune valeur n’entre dans le texte SQL, l’historique ou un journal.',
    'index.bento2Title': 'Chiffres de la sélection',
    'index.bento2Desc':
      'Sélectionnez des cellules et la barre d’état les additionne. Exactement : une somme {{code:NUMERIC(38,10)}} reste juste jusqu’au dernier chiffre.',
    'index.bento3Title': 'Aller n’importe où',
    'index.bento3Desc':
      'Quelques lettres trouvent une table, vue, routine, colonne, onglet ou connexion dans tous les schémas. Par débuts de mots, même avec des fautes de frappe.',
    'index.bento4Title': 'Copier comme, exporter',
    'index.bento4Desc':
      'La sélection en TSV, CSV, JSON, Markdown, HTML, {{code:INSERT}}, {{code:IN (…)}} ou {{code:WHERE}}. Tout un résultat vers un fichier, y compris Excel et gzip, en tâche annulable.',
    'index.bento5Title': 'Panneau de valeur',
    'index.bento5Desc':
      'La valeur complète d’une cellule à côté de la grille : texte long, JSON et XML mis en forme, binaire en hexadécimal ou en image. 50 Mo dans une cellule restent fluides.',
    'index.bento6Glyph': '≠ résultat 1 · résultat 2',
    'index.bento6Title': 'Comparer deux résultats',
    'index.bento6Desc':
      'Par colonnes clés ou par position, avec tolérances. Relancez une requête et voyez ce qui a changé. Calculé en Rust, même sur des millions de lignes.',
    'index.bento7Title': 'Requêtes enregistrées et extraits',
    'index.bento7Desc':
      'De simples fichiers {{code:.sql}} dans le dossier de votre choix, avec nom et étiquettes en commentaire d’en-tête : faciles à partager avec Git. {{code:sel}} + {{kbd:Tab}} devient une requête avec emplacements.',
    'index.bento8Title': 'Importer un fichier',
    'index.bento8Desc':
      'Aperçu, correspondance par nom, proposition de {{code:CREATE TABLE}}. Écrit avec valeurs liées, tout ou rien ou bloc par bloc.',
    'index.bento9Title': 'Copier entre serveurs',
    'index.bento9Desc':
      'Des tables d’une connexion à une autre, même entre bases différentes. Les types sont convertis et toute perte potentielle est annoncée avant exécution.',
    'index.bento10Title': 'Graphiques',
    'index.bento10Desc':
      'Courbes, barres, nuages de points depuis un résultat. Un million de points sont allégés en Rust sans perdre un seul pic.',
    'index.dbEyebrow': 'sept pilotes, onze bases',
    'index.dbHeading': 'Vos bases de données. Même derrière un tunnel.',
    'index.dbLead':
      'Profils en dossiers avec pastilles de couleur, mots de passe uniquement dans le trousseau du système. Une connexion se crée depuis une URL, ou depuis DBeaver, DataGrip, {{code:.pgpass}} ou {{code:.my.cnf}}.',
    'index.flowAria':
      'PostgreSQL, MySQL et MariaDB, SQL Server et Oracle ainsi que ClickHouse joignent Schema Commander directement ou via un tunnel SSH ; les fichiers SQLite et DuckDB s’ouvrent directement',
    'index.flowPgSub': 'et trois proches',
    'index.flowMysqlSub': 'un pilote, deux variantes',
    'index.flowMssqlSub': 'lots GO · blocs PL/SQL',
    'index.flowChSub': 'en HTTP · pour lire',
    'index.flowSqliteSub': 'fichiers · Parquet, CSV, JSON',
    'index.flowTunnel': 'TLS · Tunnel SSH',
    'index.flowTunnelSub': 'clé d’hôte vérifiée',
    'index.flowListPg':
      'et tout ce qui parle son protocole : CockroachDB, TimescaleDB, YugabyteDB',
    'index.flowListMssql':
      'lots GO, blocs PL/SQL ; Oracle sans Instant Client',
    'index.flowListCh': 'en HTTP, pour lire et analyser',
    'index.flowListFb': 'pilotes en pur Rust, aucun client à installer',
    'index.flowListSqlite':
      'fichiers sur votre disque ; DuckDB lit aussi Parquet, CSV et JSON',
    'index.flowListTunnel':
      'votre propre CA, certificat client, clé d’hôte vérifiée',
    'index.dbMore': 'Connexions, tunnels et différences selon chaque base',
    'index.aiEyebrow': 'lecture seule, pour un assistant',
    'index.aiHeading': 'Laissez votre IA demander. Vous décidez de ce qui tourne.',
    'index.aiLead':
      'Via le Model Context Protocol, un assistant sur le même ordinateur lit la structure, exécute des requêtes en lecture dans des limites fixes et propose des instructions. Tout ce qui écrit attend votre clic sur un texte lisible.',
    'index.aiNote':
      'Désactivé par défaut. Aucun port ouvert tant qu’il est coupé. Chaque connexion a son propre niveau.',
    'index.aiMore': 'Huit outils, quatre niveaux, le modèle de sécurité',
    'index.chatMsg1': 'Quels clients n’ont pas commandé depuis mars ?',
    'index.chatTool1': 'shop · public : 4 tables',
    'index.chatTool3': 'lecture seule · 3 lignes',
    'index.chatTool4': 'l’instruction, dans un nouvel onglet',
    'index.chatMsg2':
      'Trois clients : Dana Kowalski, Emre Yilmaz et Hana Novak. Leurs dernières commandes datent de février. La requête est dans un nouvel onglet si vous souhaitez la modifier.',
    'index.schemesEyebrow': 'thème = …',
    'index.schemesHeading': 'Dix-sept thèmes de couleurs. Tous WCAG AA.',
    'index.schemesLead':
      'De One Dark à Solarized Light jusqu’au C64. Éditeur et grille suivent chacun d’eux, « suivre le système » associe vos thèmes clair et sombre, et un éditeur en direct crée les vôtres.',
    'index.schemesAria': 'Thème de couleurs',
    'index.schemeComment': '-- chiffre d’affaires par pays, cette année',
    'index.schemeRows': '6 lignes',
    'index.schemeStats': 'Nombre 2 · Somme 22 347,25 · Moy. 11 173,63',
    'index.schemesNote':
      'Les couleurs ci-dessus sont les vraies valeurs de chaque thème, pas des captures d’écran.',
    'index.platformsEyebrow': 'une app, trois systèmes',
    'index.platformsHeading': 'macOS, Windows et Linux.',
    'index.platformsLead':
      'Construit avec Tauri, Rust et Angular. L’éditeur est editlicious, les grilles sont GuiExpert Table. Six langues (anglais, allemand, français, espagnol, polonais et russe), détectées depuis le système ou changées à chaud.',
    'index.osMac':
      'Apple Silicon et Intel dans une seule app universelle, avec barre de menus native.',
    'index.osWin':
      'La barre de menus est dessinée par la fenêtre, avec les mêmes actions et raccourcis.',
    'index.osWinPkg': 'installeur · .msi',
    'index.osLinux': 'Pour les bureaux avec WebKitGTK.',
    'index.page1Desc': 'Tout ce que fait le client, chapitre par chapitre.',
    'index.page2Desc': 'Connexions, tunnels, protection, différences.',
    'index.page3Desc': 'MCP : ce qu’un assistant peut faire et ne peut pas.',
    'index.page4Desc': 'Tous les raccourcis par système et questions.',
    'index.ctaReadSource': 'Lire le code source',

    // features.html
    'features.heroTitle': 'Tout ce qu’il fait.',
    'features.heroLead':
      'Six chapitres : écrire une instruction, lire ce qui revient, modifier les données, comprendre un schéma, administrer le serveur et adapter l’application.',
    'features.subnavAria': 'Chapitres',
    'features.ch1': '1 · Écrire',
    'features.ch2': '2 · Lire',
    'features.ch3': '3 · Modifier',
    'features.ch4': '4 · Comprendre',
    'features.ch5': '5 · Administrer',
    'features.ch6': '6 · L’application',
    'features.writeEyebrow': 'chapitre 1 · écrire',
    'features.writeHeading': 'Un éditeur qui connaît la base.',
    'features.writeLead':
      'Des onglets qui ne demandent jamais d’enregistrer, la complétion depuis le catalogue et l’exécution de la sélection, de l’instruction sous le curseur ou du script entier.',
    'features.runTitle': 'Exécuter',
    'features.runTagline': 'La sélection, l’instruction ou le script.',
    'features.runP1':
      'Un script est découpé selon les règles de sa base : guillemets dollar sous PostgreSQL, {{code:DELIMITER}} sous MySQL, {{code:GO}} sous SQL Server, blocs PL/SQL sous Oracle. Chaque instruction obtient un onglet de résultat avec titre et nombre de lignes ; les messages indiquent les durées.',
    'features.runP2':
      'Annuler arrête l’instruction côté serveur tout en gardant la session ouverte. Un délai maximal est optionnel.',
    'features.runKeys':
      '{{kbd:Cmd/Ctrl+Enter}} instruction · {{kbd:Cmd/Ctrl+Shift+Enter}} script · {{kbd:Cmd/Ctrl+.}} annuler',
    'features.runPill2': '2 · status · 3 lignes',
    'features.runPill3': '3 · en cours …',
    'features.compTitle': 'Complétion',
    'features.compTagline': 'Les tables, les colonnes d’un alias, la jointure.',
    'features.compP1':
      'Derrière {{code:FROM}} viennent tables et vues, derrière {{code:o.}} les colonnes de l’objet représenté par {{code:o}}, derrière {{code:JOIN}} la condition issue de la clé étrangère. Mots-clés et types s’adaptent à la base de l’onglet.',
    'features.compP2':
      '« Aller n’importe où » trouve une table, vue, routine, colonne, onglet ou connexion dans tous les schémas en quelques lettres.',
    'features.compKeys':
      '{{kbd:Ctrl+Space}} compléter · {{kbd:Cmd/Ctrl+P}} aller n’importe où',
    'features.errTitle': 'Les erreurs là où elles arrivent',
    'features.errTagline': 'Soulignées dans l’éditeur, expliquées juste à côté.',
    'features.errP1':
      'L’emplacement signalé par la base est souligné et le curseur s’y place. Code, détail et conseil du serveur sont séparés au lieu d’être tassés sur une seule ligne.',
    'features.errHint':
      '{{b:column "contry" does not exist}} · Indice : peut-être vouliez-vous dire « customers.country ». · ligne 1, colonne 14',
    'features.fmtTitle': 'Formater le SQL',
    'features.fmtTagline':
      'Seuls les espaces et la casse des mots-clés changent. Vérifié.',
    'features.fmtP1':
      'La sélection, l’instruction ou le script en une seule étape d’annulation. Casse des mots-clés, indentation, largeur de ligne, virgules et {{code:AND}}/{{code:OR}} se règlent avec aperçu en direct.',
    'features.fmtP2':
      'Chaînes, commentaires et identifiants entre guillemets restent intacts : le formateur compare les jetons du résultat avec ceux de votre texte et n’applique rien s’ils diffèrent.',
    'features.fmtKeys':
      '{{kbd:Cmd/Ctrl+Shift+F}} formater · {{kbd:Cmd/Ctrl+/}} commenter',
    'features.fmtWin': 'avant · après',
    'features.mParamTitle': 'Paramètres',
    'features.mParamDesc':
      'Demandés à l’exécution, mémorisés par onglet, liés par le pilote. Relancez avec les mêmes valeurs via {{kbd:Cmd/Ctrl+Alt+Enter}}.',
    'features.mTabsGlyph': 'onglets',
    'features.mTabsTitle': 'Des onglets qui gardent leur texte',
    'features.mTabsDesc':
      'Chaque onglet a sa propre connexion et session. Le texte est sauvegardé à la frappe et revient après un redémarrage ou un plantage.',
    'features.mSavedTitle': 'Requêtes enregistrées',
    'features.mSavedDesc':
      'De simples fichiers dans le dossier de votre choix, avec nom, description et étiquettes en en-tête de commentaire. Un panneau latéral avec recherche et aperçu.',
    'features.mSnipTitle': 'Extraits',
    'features.mSnipDesc':
      'Un mot court suivi de {{kbd:Tab}} devient une requête avec emplacements navigables. Un jeu par base, plus les vôtres.',
    'features.mHistGlyph': 'historique',
    'features.mHistTitle': 'Historique',
    'features.mHistDesc':
      'Chaque instruction avec connexion, horodatage et résultat, interrogeable. Peut être désactivé et effacé définitivement.',
    'features.mSplitGlyph': 'scinder',
    'features.mSplitTitle': 'Deux groupes d’onglets',
    'features.mSplitDesc':
      'Côte à côte ou empilés, le résultat sous ou à côté de l’éditeur, masqué ou maximisé, plus un mode zen.',
    'features.readEyebrow': 'chapitre 2 · lire',
    'features.readHeading': 'Un résultat vaut plus qu’une grille.',
    'features.readLead':
      'Il reste dans le backend. La fenêtre demande la tranche affichée ainsi que les opérations : tri, filtre, recherche, agrégats.',
    'features.cellsTitle': 'Les cellules telles qu’elles sont',
    'features.cellsTagline':
      'NULL n’est pas une chaîne vide et se distingue visuellement.',
    'features.cellsP1':
      'NULL, texte vide, nombres, booléens et données binaires ont chacun leur aspect ; le type figure dans l’en-tête. Les caractères de contrôle sont rendus visibles, les longues valeurs ne sont tronquées qu’à l’écran.',
    'features.cellsP2':
      'Épinglez des colonnes à gauche, masquez-les, déplacez-les, ajustez leurs largeurs. La liste des colonnes retrouve une colonne parmi 500 par son nom. La disposition est mémorisée par table.',
    'features.cellsKeys':
      '{{kbd:Cmd/Ctrl+K}} {{kbd:Cmd/Ctrl+C}} liste des colonnes',
    'features.cellsWin': 'résultat 1 · 5 lignes',
    'features.cellsEmpty': '(vide)',
    'features.sortTitle': 'Trier, filtrer, chercher',
    'features.sortTagline': 'Sans relancer la requête.',
    'features.sortP1':
      'Une table s’ouvre en vue table : conditions sur colonnes et {{code:ORDER BY}} s’exécutent sur le serveur avec valeurs liées. Tout autre résultat est filtré et trié sur place dans le stockage du backend.',
    'features.sortP2':
      'Cherchez dans le résultat un texte, un mot entier ou une expression régulière, sur toutes les colonnes ou une seule. Les premières occurrences arrivent aussitôt, {{kbd:F3}} les parcourt.',
    'features.sortKeys':
      '{{kbd:Cmd/Ctrl+F}} dans la grille · {{kbd:Cmd/Ctrl+G}} aller à la ligne · {{kbd:Alt+↓}} prochaine valeur différente',
    'features.sortFind': 'Rechercher',
    'features.sortHits': '3 sur 12 occurrences · colonne id',
    'features.figTitle': 'Chiffres de la sélection',
    'features.figTagline': 'Nombre, somme, moyenne, min, max. Exact.',
    'features.figP1':
      'Sélectionnez des cellules et la barre d’état affiche les chiffres additionnés en décimal dans le backend : une somme {{code:NUMERIC(38,10)}} reste juste au dernier chiffre. Pour les dates l’intervalle, pour le texte les longueurs. Un clic copie une valeur.',
    'features.figP2':
      '« Résumer la colonne » ajoute les dix valeurs les plus fréquentes.',
    'features.figKeys':
      '{{kbd:Cmd/Ctrl+K}} {{kbd:Cmd/Ctrl+A}} résumer la colonne',
    'features.figRows': '4 lignes',
    'features.figStats':
      'Nombre 3 · Somme 5 571,55 · Moy. 1 857,18 · Min 1 650,00 · Max 2 117,45',
    'features.mValTitle': 'Panneau de valeur',
    'features.mValDesc':
      'La valeur complète de la cellule sous le curseur : texte long, JSON et XML formatés sans altérer un chiffre, binaire en hexadécimal ou image, instants en UTC.',
    'features.mRowGlyph': 'ligne',
    'features.mRowTitle': 'Une ligne en formulaire',
    'features.mRowDesc':
      'Chaque colonne sur une ligne à côté de la grille, filtrable par nom. Plusieurs lignes sélectionnées s’affichent côte à côte en soulignant leurs différences.',
    'features.mPinGlyph': 'épingle',
    'features.mPinTitle': 'Onglets de résultat épinglés',
    'features.mPinDesc':
      'Épinglez un résultat pour le conserver au lancement suivant, détachez-le dans son propre onglet et comparez-en deux par clé ou par position.',
    'features.mChartTitle': 'Graphique',
    'features.mChartDesc':
      'Courbes temporelles, barres, nuages de points suggérés selon les types de colonnes. Zoom, infobulle, légende, export SVG.',
    'features.mCopyTitle': 'Copier comme',
    'features.mCopyDesc':
      'TSV, CSV, JSON, Markdown, HTML, {{code:INSERT}}, {{code:IN (…)}}, {{code:WHERE}}. Produit par le backend avec les littéraux de la base.',
    'features.mExpTitle': 'Exporter',
    'features.mExpDesc':
      'CSV, TSV, JSON, NDJSON, {{code:INSERT}}, Markdown, HTML, Excel, option gzip. Une tâche avec progression que vous pouvez arrêter.',
    'features.changeEyebrow': 'chapitre 3 · modifier',
    'features.changeHeading': 'Voir l’instruction avant qu’elle tourne.',
    'features.changeLead':
      'Tout ce qui écrit est d’abord rassemblé, montré en SQL puis écrit dans une seule transaction. La fenêtre n’envoie jamais son propre SQL : le backend le construit avec chaque valeur liée.',
    'features.editTitle': 'Éditer les données',
    'features.editTagline': 'Cellules, lignes, blocs venus d’un tableur.',
    'features.editP1':
      'Modifiez les cellules avec {{kbd:F2}} ou double-clic, NULL et valeur par défaut sous la main. Ajoutez une ligne, dupliquez, marquez pour suppression, collez un bloc, recopiez vers le bas.',
    'features.editP2':
      'Tout est écrit ensemble : suppressions, puis modifications, puis insertions. Chaque instruction doit toucher exactement une ligne ou tout est annulé. Une ligne modifiée entre-temps par un tiers est signalée.',
    'features.editKeys':
      '{{kbd:Cmd/Ctrl+S}} écrire · {{kbd:Cmd/Ctrl+Shift+I}} nouvelle ligne · {{kbd:Cmd/Ctrl+D}} recopier vers le bas',
    'features.editWin': 'products · 3 modifications',
    'features.structTitle': 'Modifier la structure',
    'features.structTagline': 'Colonnes, index, clés et contraintes en formulaire.',
    'features.structP1':
      'Les instructions s’affichent avant exécution, avec marquage des étapes pouvant perdre des données. Quand la base le permet, tout passe dans une seule transaction.',
    'features.structP2':
      'Nouvelle table, dupliquer, vider, supprimer. La définition d’une vue ou routine s’ouvre comme instruction de remplacement.',
    'features.structWin': 'products · structure',
    'features.structWarn2': 'peut tronquer les valeurs de plus de 40 caractères',
    'features.structWarn3': 'supprime une colonne et ses données',
    'features.mImpTitle': 'Importer un fichier',
    'features.mImpDesc':
      'Lu en flux dans tout encodage courant. Aperçu, correspondance par nom, proposition de {{code:CREATE TABLE}} ; tout ou rien ou bloc par bloc avec fichier d’erreurs.',
    'features.mTransferTitle': 'Copier des tables',
    'features.mTransferDesc':
      'D’une connexion à une autre, même entre moteurs différents, en flux continu. Les types sont traduits, les pertes nommées et les tables suivent l’ordre des clés étrangères.',
    'features.mTestTitle': 'Données de test',
    'features.mTestDesc':
      'Un générateur par colonne, proposé selon type, clé et nom. Une même graine produit les mêmes lignes ; unicité et clés étrangères sont respectées.',
    'features.mTxTitle': 'Transactions',
    'features.mTxDesc':
      'Une session par onglet, auto-commit ou manuel. L’état vient du serveur, jamais deviné, et fermer un onglet avec une transaction ouverte demande confirmation.',
    'features.underEyebrow': 'chapitre 4 · comprendre',
    'features.underHeading': 'Ce qui s’y trouve et comment tout se relie.',
    'features.underLead':
      'Un arbre de schéma, les détails de chaque objet, des relations à parcourir, un diagramme, une comparaison et le plan d’une requête.',
    'features.fkTitle': 'Suivre les clés étrangères',
    'features.fkTagline':
      'D’une commande vers son client, et retour vers toutes ses commandes.',
    'features.fkP1':
      '{{kbd:F4}} ouvre la ligne référencée : dans l’onglet, dans un nouvel onglet ou en aperçu rapide. {{kbd:Alt+F7}} liste les tables pointant vers la ligne avec les comptes. Plusieurs lignes à la fois, clés composites, historique arrière et avant.',
    'features.fkP2':
      'Là où la base ne déclare aucune relation, ajoutez la vôtre.',
    'features.fkKeys':
      '{{kbd:F4}} suivre · {{kbd:Shift+F4}} aperçu rapide · {{kbd:Alt+←/→}} retour, suivant',
    'features.fkRefBy': 'Référencé par',
    'features.planTitle': 'Plan d’exécution',
    'features.planTagline': 'Un seul tableau arborescent pour chaque base.',
    'features.planP1':
      'Quel que soit le format renvoyé par la base (JSON, XML, arbre texte), il est lu dans un seul modèle : lignes estimées et réelles, temps propre et total, coût. Des indices signalent les anomalies.',
    'features.planP2':
      '« Avec exécution » exécute réellement l’instruction dans une transaction annulée, après accord de la protection de connexion.',
    'features.planKeys': '{{kbd:Cmd/Ctrl+K}} {{kbd:Cmd/Ctrl+X}} plan',
    'features.cmpTitle': 'Comparer deux schémas',
    'features.cmpTagline': 'Ce qui n’existe qu’ici, que là-bas, ou diffère.',
    'features.cmpP1':
      'Deux schémas, ou un schéma face à un instantané enregistré. Les définitions s’affichent côte à côte et un script de migration s’ouvre en proposition dans un onglet.',
    'features.cmpP2':
      'L’application n’exécute jamais ce script d’elle-même. Toute étape risquant une perte de données est commentée et signalée.',
    'features.cmpWin': 'staging → production',
    'features.cmpDanger': '-- DANGER : supprime la colonne et ses données',
    'features.cmpBar': '6 différences dans 4 tables',
    'features.mTreeGlyph': 'arbre',
    'features.mTreeTitle': 'Arbre de schéma',
    'features.mTreeDesc':
      'Schémas, tables, vues et routines de la connexion active, avec filtre et actions sur chaque nœud. Les noms sont cités selon la syntaxe de la base.',
    'features.mDdlTitle': 'Détails d’objet',
    'features.mDdlDesc':
      'Colonnes, index, contraintes, relations, privilèges, statistiques et DDL à lire, copier ou ouvrir dans un onglet.',
    'features.mErTitle': 'Diagramme ER',
    'features.mErDesc':
      'Un schéma entier ou une table avec ses voisines, disposé automatiquement. Export en SVG, Mermaid ou DBML.',
    'features.mSearchTitle': 'Rechercher sur le serveur',
    'features.mSearchDesc':
      'Où apparaît un texte ? Dans les lignes de toutes les tables avec limites, et dans les définitions des vues, routines, déclencheurs, checks et valeurs par défaut.',
    'features.opEyebrow': 'chapitre 5 · administrer',
    'features.opHeading': 'Le serveur, pas seulement ses tables.',
    'features.opLead':
      'Qui est connecté, qui peut faire quoi, et une copie avant de rien changer.',
    'features.monTitle': 'Moniteur serveur',
    'features.monTagline': 'Sessions, requêtes en cours, qui bloque qui.',
    'features.monP1':
      'Se rafraîchit à intervalles réguliers. Annulez une requête ou fermez une session après confirmation. Les requêtes des autres utilisateurs ne sont qu’affichées : jamais enregistrées dans l’historique ni dans un journal.',
    'features.monWin': 'shop-live · moniteur',
    'features.monSec': 'secondes',
    'features.monBlocked': 'bloqué par',
    'features.monSessions': '4 sessions',
    'features.monState': '1 active · 2 en attente',
    'features.monCancel': 'Annuler l’instruction …',
    'features.rightsTitle': 'Utilisateurs et droits',
    'features.rightsTagline': 'Ce que chacun peut faire, et par quel rôle.',
    'features.rightsP1':
      'Utilisateurs, rôles et appartenances, une matrice tables × droits. Les changements sont regroupés en instructions SQL avec avertissement sur ce qui est risqué, puis exécutés après confirmation.',
    'features.rightsP2':
      'Un mot de passe n’est jamais affiché : ni dans l’aperçu, ni dans l’historique, ni dans un journal. PostgreSQL reçoit un vérificateur SCRAM plutôt que le mot de passe en clair.',
    'features.rightsWin': 'shop · droits de « report »',
    'features.rightsTable': 'table',
    'features.rightsVia': '✓ via readers',
    'features.rightsNew': '✓ nouveau',
    'features.mBackupTitle': 'Sauvegarder et restaurer',
    'features.mBackupDesc':
      'Avec les outils natifs de la base trouvés sur la machine et lancés sans shell ; le mot de passe n’est jamais un argument. Un fichier SQLite est copié ; un export SQL simple marche sans outils.',
    'features.mProtGlyph': 'libre · demander · lecture seule',
    'features.mProtTitle': 'Protection',
    'features.mProtDesc':
      'Un niveau par connexion. Les instructions sont classées en lecture, écriture, DDL ou dangereuses dans le backend, qui déclenche aussi la confirmation.',
    'features.mAiTitle': 'Contrôle IA',
    'features.mAiDesc':
      'Désactivé par défaut. Un assistant lit la structure, exécute des requêtes en lecture et propose le reste. {{a:ai.html|Comment cela fonctionne}}',
    'features.appEyebrow': 'chapitre 6 · l’application',
    'features.appHeading': 'À arranger selon vos goûts.',
    'features.appLead':
      'Raccourcis, couleurs, langue et disposition sont des réglages conservés d’une session à l’autre.',
    'features.mPalTitle': 'Palette de commandes',
    'features.mPalDesc':
      'Chaque fonction est une action nommée. La palette la trouve, le menu l’affiche avec son raccourci actuel.',
    'features.mKeysTitle': 'Vos raccourcis',
    'features.mKeysDesc':
      'Un jeu de raccourcis par système et un éditeur pour les vôtres, accords compris. {{a:keyboard.html|Les raccourcis par défaut}}',
    'features.mSchemesGlyph': '17 + les vôtres',
    'features.mSchemesTitle': 'Thèmes de couleurs',
    'features.mSchemesDesc':
      'Fixes ou suivant le système. Un éditeur en direct pour chaque couleur avec indicateurs de contraste, import et export.',
    'features.mLangTitle': 'Six langues',
    'features.mLangDesc':
      'Anglais, allemand, français, espagnol, polonais et russe — détectée depuis le système ou changée à la volée.',
    'features.mSettingsTitle': 'Réglages',
    'features.mSettingsDesc':
      'Une boîte de dialogue avec recherche, réinitialisation par valeur, export et import.',
    'features.mMenuGlyph': 'menu',
    'features.mMenuTitle': 'Menus',
    'features.mMenuDesc':
      'Barre de menus native sur macOS, dessinée dans la fenêtre ailleurs, et menus contextuels. Tous bâtis sur les mêmes actions.',

    // databases.html
    'db.heroEyebrow': 'vers …',
    'db.heroTitle': 'Vos bases de données, telles qu’elles sont.',
    'db.heroLead':
      'Des serveurs joints par leur protocole ou via HTTP, deux bases qui vivent dans un fichier et trois proches de PostgreSQL reconnus automatiquement. Chaque dialecte garde ses règles : guillemets, séparateurs de scripts, plans, transactions.',
    'db.kindsEyebrow': 'dix-neuf types de bases',
    'db.kindsHeading': 'Ce qu’il parle.',
    'db.pgDesc':
      'Guillemets dollar dans les scripts, {{code:EXPLAIN}} en JSON, sessions en lecture seule côté serveur, rôles avec SCRAM.',
    'db.mysqlDesc':
      '{{code:DELIMITER}} dans les scripts, accents graves pour les noms, utilisateurs avec hôtes. Un seul pilote pour MySQL et MariaDB.',
    'db.mariaDesc':
      'Reconnu à la réponse du serveur. Ses propres outils ({{code:mariadb-dump}}, {{code:mariadb}}) sont aussi détectés.',
    'db.mssqlDesc':
      '{{code:GO}} sépare les lots, noms entre crochets, plans en XML, connexions et utilisateurs.',
    'db.mssqlTag': 'export SQL simple',
    'db.sqliteDesc':
      'Un fichier sur votre disque. Et une base de démonstration en mémoire, prête dès le premier lancement pour tout essayer sans serveur.',
    'db.sqliteTag': 'copie du fichier',
    'db.pgRelDesc':
      'Ils parlent le protocole PostgreSQL. L’app identifie qui répond et s’adapte : annulation, état de transaction, catalogue.',
    'db.pgRelTag': 'connecter en PostgreSQL',
    'db.oracleDesc':
      'Un pilote en pur Rust : aucun Instant Client à installer. Les blocs PL/SQL se terminent sur une ligne {{code:/}}, les dates sont liées comme dates. Exécuter, parcourir, détails et DDL, éditer, chercher.',
    'db.notYetTag': 'plans, moniteur, droits : pas encore',
    'db.chDesc':
      'Via son interface HTTP, pour lire et analyser : exécuter, annuler, parcourir, filtrer, chercher. Pas de transactions ni de clés uniques, donc pas d’édition dans la grille.',
    'db.readAnalyseTag': 'lire et analyser',
    'db.duckDesc':
      'Intégré. Un fichier ou {{code::memory:}}, et {{code:SELECT * FROM \'sales.parquet\'}} fonctionne aussitôt. Rien n’est téléchargé : les extensions ne sont jamais chargées automatiquement.',
    'db.trinoDesc':
      'Via HTTP, un profil par catalogue : exécuter, annuler, parcourir, filtrer, chercher. Le pilote limite la session à la lecture ; les valeurs deviennent des littéraux vérifiés faute de liaison dans le protocole.',
    'db.libsqlDesc':
      'Le dialecte SQLite derrière un serveur : tout ce qui fonctionne pour un fichier SQLite, hormis la copie comme sauvegarde. Un battement maintient les transactions ouvertes.',
    'db.libsqlTag': 'jeton sur TLS',
    'db.d1Desc':
      'Via l’API REST de Cloudflare avec jeton API : exécuter et lire en dialecte SQLite. Une requête par instruction, donc pas de transactions ni d’édition de lignes.',
    'db.d1Tag': 'pas encore testé contre Cloudflare',
    'db.fbDesc':
      'Un pilote en pur Rust. Exécuter, annuler, parcourir, détails, éditer des lignes, chercher ; les valeurs {{code:NUMERIC}} gardent chaque chiffre, {{code:SET TERM}} découpe les scripts.',
    'db.bqDesc':
      'Via l’API REST de Google avec la clé d’un compte de service : exécuter, annuler, parcourir les jeux de données, filtrer, chercher. Attention aux coûts : une vue table lit la table.',
    'db.bqTag': 'vérifié uniquement sur l’émulateur',
    'db.sfDesc':
      'Via son API SQL avec jeton d’accès programmatique ou paire de clés : exécuter, annuler, parcourir, filtrer, chercher, avec l’entrepôt et le rôle par défaut de l’utilisateur.',
    'db.sfTag': 'pas encore testé sur un vrai compte',
    'db.db2Desc':
      'Db2 pour Linux, UNIX et Windows avec un pilote en pur Rust : aucun client IBM à installer. Exécuter, annuler, parcourir, filtrer, chercher ; chaque instruction est validée à l’exécution.',
    'db.db2Tag': 'jamais encore testé sur un serveur',
    'db.kindsNote':
      'Les pilotes sont testés contre de vrais serveurs en conteneurs ; SQLite et DuckDB tournent dans les tests. Les exceptions figurent sur leurs cartes : Cloudflare D1, Snowflake et Db2 ont été écrits d’après la documentation, BigQuery a tourné sur son émulateur.',
    'db.connectEyebrow': 'un profil',
    'db.connectHeading': 'Se connecter.',
    'db.connectLead':
      'Une connexion est un profil : où, sous quel nom, avec quelle sécurité. Les profils se rangent en dossiers, portent une couleur visible sur leurs onglets et ne contiennent jamais de secret.',
    'db.keychainTitle': 'Mots de passe dans le trousseau',
    'db.keychainTagline': 'Pas dans un fichier. Pas dans un export.',
    'db.keychainP':
      'Après une connexion réussie, le mot de passe rejoint le trousseau du système : Trousseau sur macOS, Gestionnaire d’informations d’identification sur Windows, Secret Service sur Linux. Le fichier des profils peut être lu par n’importe qui sans rien révéler.',
    'db.keychainComment': '// jamais de mot de passe ici',
    'db.sshTitle': 'Tunnel SSH',
    'db.sshTagline':
      'Pour la base qui n’est pas sur Internet. La plupart ne le sont pas.',
    'db.sshP':
      'Authentifiez-vous avec l’agent SSH, une clé ou un mot de passe. La clé d’hôte est vérifiée dans {{code:known_hosts}} ; une clé inconnue demande confirmation de son empreinte, une clé modifiée est refusée. {{code:~/.ssh/config}} est lu pour les hôtes et utilisateurs sans jamais rien exécuter.',
    'db.sshWin': 'shop-live · tunnel',
    'db.sshComment': '# vous → bastion → base de données',
    'db.tlsTitle': 'TLS, comme votre serveur l’exige',
    'db.tlsTagline': 'De « désactivé » à « tout vérifier ».',
    'db.tlsP':
      'Choisissez le mode par connexion, fournissez votre propre autorité de certification et un certificat client si le serveur en demande un. Les mêmes réglages sont transmis aux outils de sauvegarde pour qu’un dump soit aussi sûr que la session.',
    'db.tlsMode': 'vérifier le certificat et le nom d’hôte',
    'db.tlsConnected': 'connecté',
    'db.tlsStatus':
      'PostgreSQL · certificat et nom d’hôte vérifiés · via bastion.example.com',
    'db.mUrlTitle': 'Depuis une URL',
    'db.mUrlDesc':
      'Collez une URL de connexion pour remplir le profil. Un mot de passe dans l’URL part au trousseau, pas dans le profil.',
    'db.mToolsTitle': 'Depuis d’autres outils',
    'db.mToolsDesc':
      'Importe les connexions de DBeaver et DataGrip, ainsi que {{code:.pgpass}}, {{code:pg_service.conf}}, {{code:.my.cnf}} et l’environnement.',
    'db.mExportGlyph': 'export',
    'db.mExportTitle': 'Emportez-les',
    'db.mExportDesc':
      'Exportez vos profils dans un fichier et importez-les ailleurs. Sans mots de passe.',
    'db.protEyebrow': 'l’accident',
    'db.protHeading': 'Protection pour la production.',
    'db.protLead':
      'Chaque connexion dispose d’un niveau. Le backend classe chaque instruction comme lecture, écriture, DDL ou dangereuse et tranche ; la fenêtre ne fait qu’afficher la confirmation.',
    'db.lvFreeGlyph': 'libre',
    'db.lvFreeTitle': 'Libre',
    'db.lvFreeDesc':
      'Seul ce qui est dangereux demande confirmation : un {{code:DELETE}} ou {{code:UPDATE}} sans {{code:WHERE}}, un {{code:DROP}}, un {{code:TRUNCATE}}.',
    'db.lvAskGlyph': 'demander',
    'db.lvAskTitle': 'Demander',
    'db.lvAskDesc':
      'Tout sauf la lecture demande d’abord confirmation. Pour ce qui est dangereux, vous tapez le nom de la connexion.',
    'db.lvRoGlyph': 'lecture seule',
    'db.lvRoTitle': 'Lecture seule',
    'db.lvRoDesc':
      'Rien d’autre que la lecture ne s’exécute. Édition, import, copie entrante et restauration sont refusés dans le backend.',
    'db.protNote':
      'Le même contrôle protège tout ce qui écrit : éditeur, grille, changements de structure, import, copie de tables, données de test, droits, fin de session.',
    'db.diffEyebrow': 'dialecte',
    'db.diffHeading': 'Ce qui diffère et comment l’app s’adapte.',
    'db.rowSplit': 'Scripts découpés à',
    'db.t1SplitPg': '{{code:;}}, avec guillemets dollar',
    'db.t1SplitMysql': '{{code:;}} et {{code:DELIMITER}}',
    'db.t1SplitMssql': '{{code:;}} et {{code:GO}}',
    'db.rowQuote': 'Noms cités avec',
    'db.rowParams': 'Paramètres',
    'db.t1Params':
      '{{code::name}}, {{code:${name}}}, {{code:?}}, {{code:$1}} : les formes actives se règlent par connexion ; le pilote lie les valeurs',
    'db.rowAiRo': 'Lecture seule, pour un assistant',
    'db.t1RoPg': 'transaction en lecture seule sur le serveur',
    'db.t1RoMysql': 'session en lecture seule sur le serveur',
    'db.t1RoMssql': 'une transaction annulée ensuite',
    'db.rowBackup': 'Sauvegarde et restauration',
    'db.t1BkMysql': 'mysqldump ou mariadb-dump, mysql',
    'db.t1BkMssql': 'export SQL simple',
    'db.t1BkSqlite': 'copie du fichier',
    'db.rowNoTools': 'Sans outils',
    'db.t1NoTools': 'un export SQL simple produit par l’app, et sa restauration',
    'db.t2SplitOracle': '{{code:;}}, blocs PL/SQL à une ligne {{code:/}}',
    'db.t2SplitCh': '{{code:;}}, avec échappements antislash',
    'db.t2SplitDuck': '{{code:;}}, avec guillemets dollar',
    'db.rowBind': 'Valeurs liées en',
    'db.t2BindOracle': '{{code::1}}, une date comme date',
    'db.t2RoOracle': 'une transaction annulée ensuite',
    'db.t2RoCh': '{{code:readonly = 1}} sur la session du serveur',
    'db.t2RoDuck': 'structure seule : une requête pourrait lire n’importe quel fichier',
    'db.rowTx': 'Transactions',
    'db.t2TxOracle': 'auto-commit par l’app ou manuel',
    'db.t2TxCh': 'aucune',
    'db.t2TxDuck': 'oui, une base partagée entre tous les onglets d’un profil',
    'db.rowMissing': 'Pas encore présent',
    'db.t2MissOracle': 'plan, moniteur, droits, édition de structure, sauvegarde',
    'db.t2MissCh': 'édition de lignes, import, copie de tables, plan, moniteur, droits',
    'db.t2MissDuck': 'plan, édition de structure',
    'db.diffNote':
      'Plans, détails d’objets, DDL, diagramme ER, comparaison de schémas, moniteur et droits interrogent le catalogue de chaque base avec paramètres liés. Ce qu’une base ne propose pas encore est masqué au lieu d’échouer.',

    // ai.html
    'ai.heroEyebrow': 'lecture seule, pour un assistant',
    'ai.heroTitle': 'Votre IA demande. Vous décidez de ce qui tourne.',
    'ai.heroLead':
      'Via le {{a:https://modelcontextprotocol.io|Model Context Protocol}}, un assistant tel que Claude Code utilise l’application en cours : il lit la structure, exécute des requêtes en lecture dans des limites strictes et propose le reste. {{b:Désactivé par défaut.}}',
    'ai.chatMsg1': 'Le rapport de commandes est lent. Pourquoi ?',
    'ai.chatTool1': 'orders : 6 colonnes, 1 index',
    'ai.chatTool2': 'Seq Scan on orders, 48 112 lignes',
    'ai.chatMsg2':
      'Le rapport filtre sur {{mono:placed_at}} sans index dessus. J’en ai proposé un : vous verrez l’instruction dans l’application, et elle ne s’exécute que si vous cliquez sur « Exécuter ».',
    'ai.levelsEyebrow': 'connexion WHEN …',
    'ai.levelsHeading': 'Quatre niveaux, par connexion.',
    'ai.levelsLead':
      'Ce qu’un assistant peut faire est décidé dans le backend, connexion par connexion. L’assistant n’ouvre jamais une connexion : il travaille sur celles que vous avez ouvertes.',
    'ai.lv1Glyph': 'désactivé',
    'ai.lv1Title': 'Désactivé',
    'ai.lv1Desc':
      'Rien. La connexion n’est même pas citée. C’est le réglage par défaut, et il le reste pour chaque connexion protégée tant que vous ne décidez pas autrement.',
    'ai.lv2Glyph': 'structure',
    'ai.lv2Title': 'Structure seule',
    'ai.lv2Desc':
      'Schémas, tables, colonnes, clés, DDL. Aucune instruction de l’assistant ne tourne, pas même un plan : ses estimations viennent des données.',
    'ai.lv3Glyph': 'lecture',
    'ai.lv3Title': 'Requêtes en lecture',
    'ai.lv3Desc':
      'Une instruction de lecture par appel, sur une session en lecture seule côté serveur, 30 secondes maximum, dans les limites ci-dessous.',
    'ai.lv4Glyph': 'proposer',
    'ai.lv4Title': 'Écriture sur proposition',
    'ai.lv4Desc':
      'L’assistant peut proposer des instructions qui écrivent. Chacune vous est montrée et ne s’exécute qu’après votre clic. Une connexion en lecture seule n’écrit jamais, même ainsi.',
    'ai.toolsHeading': 'Huit outils.',
    'ai.colTool': 'Outil',
    'ai.colNeeds': 'Requiert',
    'ai.colDoes': 'Ce qu’il fait',
    'ai.needStructure': 'structure',
    'ai.needRead': 'lecture',
    'ai.needReadPropose': 'lecture / proposer',
    'ai.t1Desc': 'Version et limites',
    'ai.t2Desc':
      'Id, nom, type, ouverte ou non, niveau. Ni hôte, ni utilisateur, ni mot de passe',
    'ai.t3Desc': 'Les schémas, ou les objets d’un schéma',
    'ai.t4Desc': 'Colonnes, clés, relations, DDL',
    'ai.t5Desc': '{{b:Une}} instruction de lecture, bornée',
    'ai.t6Desc': 'Le plan estimé, sans exécution',
    'ai.t7Desc': 'Texte dans un nouvel onglet. Rien n’est exécuté',
    'ai.t8Desc': 'Une proposition pour vous. Ne tourne qu’après votre clic',
    'ai.readingEyebrow': 'deux fois',
    'ai.readingHeading': 'Ce que « lecture » veut dire.',
    'ai.readingLead':
      'Deux verrous, pas un seul. L’instruction doit être classée en lecture par le même contrôle qui protège la production. Et elle tourne dans sa propre session où le {{b:serveur}} n’autorise que la lecture.',
    'ai.r1Title': 'Transactions en lecture seule',
    'ai.r1Desc':
      '{{code:default_transaction_read_only}} sur la session de l’assistant.',
    'ai.r2Title': 'Session en lecture seule',
    'ai.r2Desc': '{{code:SET SESSION TRANSACTION READ ONLY}}.',
    'ai.r3Desc': 'Le pragma est activé pour l’appel puis rétabli aussitôt.',
    'ai.r4Title': 'Annulée',
    'ai.r4Desc':
      'Sans tel interrupteur de session, l’instruction tourne dans une transaction annulée à la fin.',
    'ai.r5Desc':
      'Fixé sur la session serveur sans pouvoir être retiré. Les fonctions de table externes ({{code:url}}, {{code:file}}, {{code:remote}}) ne comptent pas comme lecture.',
    'ai.r6Title': 'Structure seule',
    'ai.r6Desc':
      'Une requête y lirait n’importe quel fichier de l’ordinateur : aucune n’est donc lancée pour un assistant.',
    'ai.r7Glyph': 'une instruction',
    'ai.r7Title': 'Aucun contrôle de session',
    'ai.r7Desc':
      '{{code:BEGIN}}, {{code:COMMIT}}, {{code:USE}}, {{code:SET}} et équivalents ne comptent pas comme lecture.',
    'ai.r8Title': 'Une limite de temps',
    'ai.r8Desc': 'Un appel se termine au bout de trente secondes au plus tard.',
    'ai.limitsHeading': 'Ce qui peut sortir.',
    'ai.limitsLead':
      'Tout ce qu’un assistant lit lui est transmis, et donc à son fournisseur. La réponse est donc bornée et chaque appel reste visible.',
    'ai.stat1': 'lignes par réponse par défaut, 1 000 au maximum',
    'ai.stat2': 'caractères par réponse par défaut',
    'ai.stat3': 'caractères par valeur, coupée et signalée au-delà',
    'ai.stat4': 'jeton entre l’auxiliaire de l’assistant et l’app',
    'ai.faq1Q': 'Colonnes masquées',
    'ai.faq1P1':
      'Les colonnes dont le {{b:nom}} contient {{code:password}}, {{code:passwd}}, {{code:pwd}}, {{code:secret}}, {{code:token}}, {{code:api_key}}, {{code:private_key}}, {{code:credential}} ou un motif personnalisé reviennent sous forme {{code:[hidden]}}.',
    'ai.faq1P2':
      'C’est un filtre sur les noms, annoncé comme tel : un alias ({{code:SELECT password AS x}}) ou une expression le contourne. Pour une garantie stricte, réglez la connexion sur « structure seule » ou donnez à l’assistant son propre utilisateur sans droits sur ces colonnes.',
    'ai.faq2Q': 'Propositions',
    'ai.faq2P1':
      '{{code:propose_query}} affiche l’instruction, la connexion et la raison donnée par l’assistant en texte brut. « Exécuter » ouvre un onglet et lance l’instruction comme si vous l’aviez tapée : avec la protection de la connexion et dans votre historique. L’assistant sait seulement si vous avez accepté, le nombre de lignes touchées ou le début de l’erreur.',
    'ai.faq2P2':
      'Un dialogue par proposition, le bouton « Exécuter » est temporairement désactivé pour éviter un clic accidentel, et une proposition expire après cinq minutes. Les instructions contenant des caractères invisibles ou bidirectionnels sont refusées : ce que vous lisez est exactement ce qui tourne.',
    'ai.faq3Q': 'Voir ce qui se passe',
    'ai.faq3P1':
      'La barre d’état indique « IA connectée » lorsqu’un assistant l’est. Le dialogue conserve un journal en mémoire de chaque appel : outil, connexion, instruction, lignes, résultat. « Déconnecter » coupe tous les assistants ; désactiver le contrôle ferme le port et supprime le fichier de jeton.',
    'ai.faq4Q': 'Les données ne sont pas des instructions',
    'ai.faq4P1':
      'Du texte venu d’une base (valeurs, noms, commentaires) peut tenter de se faire passer pour une consigne à l’assistant. L’app n’exécute rien qui provienne des données et indique à l’assistant que ce ne sont que des données. Que l’assistant le respecte ne dépend pas de l’app : c’est pourquoi toute écriture exige votre clic sur un SQL lisible.',
    'ai.faq5Q': 'Erreurs',
    'ai.faq5P1':
      'Si une instruction mentionnant un motif masqué échoue, l’assistant apprend seulement l’échec : un message d’erreur peut citer des valeurs.',
    'ai.setupHeading': 'Configuré en quatre étapes.',
    'ai.step1': '{{b:1.}} Menu {{b:Schéma → Contrôle IA (MCP) …}}, activez-le.',
    'ai.step2':
      '{{b:2.}} Choisissez par connexion ce qu’un assistant est autorisé à faire.',
    'ai.step3':
      '{{b:3.}} « Copier la commande pour Claude Code » et lancez-la dans un terminal, ou copiez l’entrée pour le fichier de configuration d’un autre assistant.',
    'ai.step4':
      '{{b:4.}} « Tester la connexion » démarre l’auxiliaire comme un assistant et interroge l’app à travers lui.',
    'ai.setupNote1':
      'L’auxiliaire {{code:schema-commander-mcp}} accompagne l’application. Il parle MCP sur stdio, ne connaît aucune base et n’écrit rien sur disque.',
    'ai.codeComment1': '# dans un terminal',
    'ai.codeComment2': '# comment les pièces communiquent',
    'ai.setupNote2':
      'L’app n’écoute que lorsque le contrôle est actif, uniquement sur {{code:127.0.0.1}}, sur un port aléatoire. Port et jeton résident dans un fichier lisible uniquement par votre utilisateur.',
    'ai.ctaTechNotes': 'Notes techniques',

    // keyboard.html
    'kb.heroEyebrow': 'touches',
    'kb.heroTitle': 'Les mains sur le clavier.',
    'kb.heroLead':
      'Chaque fonction de l’application est une action. Une action a un nom, une place dans le menu, une entrée dans la palette de commandes ({{kbd:Cmd/Ctrl+Shift+P}}) et un raccourci personnalisable.',
    'kb.shortcutsEyebrow': 'raccourcis par système',
    'kb.shortcutsHeading': 'Les valeurs par défaut.',
    'kb.shortcutsLead':
      'Deux frappes successives forment un accord : {{kbd:⌘K}} {{kbd:⌘X}} signifie appuyer sur l’une puis l’autre. Modifiez-les dans l’éditeur de raccourcis, {{kbd:Cmd/Ctrl+K}} {{kbd:Cmd/Ctrl+S}}. Les touches propres à l’éditeur (copier, coller, annuler, chercher) lui restent réservées.',
    'kb.filterPlaceholder': 'Filtrer … essayez « plan » ou « résultat »',
    'kb.filterAria': 'Filtrer les raccourcis',
    'kb.colAction': 'Action',
    'kb.none':
      'Aucun raccourci ne correspond. L’action existe peut-être sans touche par défaut : regardez dans la palette de commandes.',
    'kb.note':
      'Les actions sans raccourci par défaut ne sont pas listées. Elles figurent toutes dans la palette de commandes et dans le menu.',
    'kb.widgetsEyebrow': 'focus',
    'kb.widgetsHeading': 'Où agit chaque touche.',
    'kb.widgetsLead':
      'Un raccourci ne vous surprend jamais au mauvais endroit : les touches simples ne déclenchent rien pendant la saisie et la grille possède ses propres raccourcis.',
    'kb.w1Glyph': 'éditeur',
    'kb.w1Title': 'Dans l’éditeur SQL',
    'kb.w1Desc':
      'Copier, couper, coller, tout sélectionner, annuler, chercher ({{kbd:Cmd/Ctrl+F}}, {{kbd:F3}}) et complétion ({{kbd:Ctrl+Space}}) appartiennent à l’éditeur. Les touches simples et AltGr restent toujours du texte.',
    'kb.w2Glyph': 'grille',
    'kb.w2Title': 'Dans un résultat',
    'kb.w2Desc':
      'Flèches, {{kbd:Shift}} + flèches pour une plage, {{kbd:Cmd/Ctrl+F}} cherche dans le résultat (pas dans l’éditeur), {{kbd:F2}} modifie une cellule, {{kbd:F4}} suit une clé étrangère.',
    'kb.w3Glyph': 'arbre · menu · dialogue',
    'kb.w3Title': 'Dans les listes, menus et dialogues',
    'kb.w3Desc':
      'Arbres, menus, listes et séparateurs suivent les pratiques ARIA : flèches, {{kbd:Origine}}, {{kbd:Fin}}, frappe pour trouver, {{kbd:Échap}} pour fermer.',
    'kb.faqEyebrow': 'questions',
    'kb.faqHeading': 'Déjà posées.',
    'kb.faq1Q': 'Où sont stockés mes mots de passe ?',
    'kb.faq1P':
      'Dans le trousseau de votre système (Trousseau sur macOS, Gestionnaire d’informations d’identification sur Windows, Secret Service sur Linux), ou nulle part : une connexion peut demander à chaque fois. Le fichier des profils ne contient jamais de secret, et son export non plus.',
    'kb.faq2Q': 'L’application envoie-t-elle des données quelque part ?',
    'kb.faq2P':
      'Non. Aucun compte, aucune télémétrie et aucune vérification de mise à jour. L’app ne parle qu’aux bases auxquelles vous la connectez et au serveur SSH si vous configurez un tunnel. Le contrôle IA reste éteint jusqu’à activation, et n’écoute alors que localement.',
    'kb.faq3Q': 'Qu’advient-il de mon texte si l’app plante ?',
    'kb.faq3P':
      'Chaque onglet est sauvegardé peu après la saisie. Après un redémarrage ou un plantage, vos onglets reviennent avec leur texte, leur connexion et le curseur. C’est pourquoi rien ne demande « enregistrer ? ». Un onglet lié à un fichier {{code:.sql}} s’y enregistre avec {{kbd:Cmd/Ctrl+S}} en préservant son encodage.',
    'kb.faq4Q': 'Puis-je casser la production par accident ?',
    'kb.faq4P':
      'Beaucoup moins facilement. Attribuez un niveau de protection : « demander » pose une question avant tout ce qui n’est pas lecture, « lecture seule » bloque tout le reste. La classification se fait dans le backend, jamais dans la fenêtre. Édition, import, copie de tables et structure passent tous par le même contrôle.',
    'kb.faq5Q': 'Quelle taille peut atteindre un résultat ?',
    'kb.faq5P':
      'Les résultats sont conservés dans le backend, d’abord en mémoire puis sur disque au-delà d’un seuil réglable. La grille ne demande que les lignes affichées. Tri, filtre, recherche et calculs de sélection opèrent sur le résultat stocké sans relancer la requête.',
    'kb.faq6Q': 'Pourquoi Windows m’avertit à l’ouverture ?',
    'kb.faq6P':
      'L’app macOS est signée avec un Apple Developer ID et notarisée par Apple : elle s’ouvre comme n’importe quelle app. Les installeurs Windows ne sont pas encore signés, donc SmartScreen ne reconnaît pas l’éditeur : choisissez « Informations complémentaires » puis « Exécuter quand même ». Le code source de chaque version correspond au tag GitHub ; les paquets y sont construits par un workflow public.',
    'kb.faq7Q': 'Avec quoi est-ce construit ?',
    'kb.faq7P':
      'Tauri 2 avec un backend Rust et une interface Angular. L’éditeur SQL est {{a:https://krocon.de/products/editlicious/|editlicious}}, les grilles utilisent {{a:https://gui.expert|GuiExpert Table}}. Chaque paquet inclut les licences de ses composants ; Aide → À propos les affiche.',
  };

  TRANSLATIONS.es = {
    // Page metadata
    'meta.index.title':
      'Schema Commander – un cliente SQL centrado en el teclado para macOS, Windows y Linux',
    'meta.index.description':
      'Schema Commander es un cliente SQL rápido y controlado por teclado para PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, ClickHouse, DuckDB y SQLite: editor con autocompletado, resultados en Rust, edición con vista previa, planes, diagramas ER y control IA. Gratis y de código abierto (MIT).',
    'meta.index.ogTitle': 'Schema Commander – consulta, lee, cambia, confirma',
    'meta.index.ogDescription':
      'Cliente SQL centrado en el teclado para macOS, Windows y Linux. PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, ClickHouse, DuckDB, SQLite. Gratis y de código abierto.',
    'meta.features.title': 'Funciones – Schema Commander',
    'meta.features.description':
      'Todo lo que hace Schema Commander: escribir SQL con completado y formato, leer grandes resultados, editar datos con vista previa, planes, diagramas y comparación de esquemas, copias de seguridad, importación, monitor y permisos.',
    'meta.features.ogTitle': 'Funciones – Schema Commander',
    'meta.features.ogDescription':
      'Escritura SQL con completado y formato, grandes resultados, edición con vista previa, planes de ejecución, diagramas ER, comparación de esquemas, copias, monitor y permisos.',
    'meta.databases.title': 'Bases de datos y conexiones – Schema Commander',
    'meta.databases.description':
      'Schema Commander se conecta a PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, ClickHouse, Trino, Firebird, BigQuery, Snowflake, Db2, DuckDB y SQLite, además de CockroachDB, TimescaleDB, YugabyteDB, libSQL/Turso y Cloudflare D1: perfiles, llavero, túneles SSH, TLS, importación y protección para producción.',
    'meta.databases.ogTitle': 'Bases de datos y conexiones – Schema Commander',
    'meta.databases.ogDescription':
      'Diecinueve tipos de bases, perfiles en carpetas, llavero del sistema, túneles SSH, TLS, importación de conexiones y protección para producción.',
    'meta.ai.title': 'Control IA por MCP – Schema Commander',
    'meta.ai.description':
      'Un asistente IA en el mismo equipo puede usar Schema Commander mediante el Model Context Protocol: leer la estructura, ejecutar consultas de lectura con límites y proponer sentencias que confirmas. Ocho herramientas, cuatro niveles por conexión, desactivado por defecto.',
    'meta.ai.ogTitle': 'Control IA por MCP – Schema Commander',
    'meta.ai.ogDescription':
      'Ocho herramientas MCP, cuatro niveles por conexión, solo lectura garantizada y confirmación para cada escritura. Desactivado por defecto.',
    'meta.keyboard.title': 'Teclado y preguntas – Schema Commander',
    'meta.keyboard.description':
      'Todos los atajos de teclado predeterminados de Schema Commander para macOS, Windows y Linux, y respuestas a las preguntas frecuentes.',
    'meta.keyboard.ogTitle': 'Teclado y preguntas – Schema Commander',
    'meta.keyboard.ogDescription':
      'Todos los atajos de teclado predeterminados de Schema Commander para macOS, Windows y Linux, más respuestas a preguntas frecuentes.',

    // Common UI
    'common.skip': 'Saltar al contenido',
    'common.navAria': 'Páginas',
    'common.navFeatures': 'Funciones',
    'common.navDatabases': 'Bases de datos',
    'common.navAi': 'Control IA',
    'common.navKeyboard': 'Teclado',
    'common.navDownload': 'Descargar',
    'common.langLabel': 'Idioma',
    'common.allFeatures': 'Todas las funciones',
    'common.ctaHeading': 'Ejecútalo.',
    'common.ctaDownloadGh': 'Descargar en GitHub',
    'common.ctaNote':
      'Gratis y de código abierto bajo licencia MIT. La app de macOS está firmada y notarizada; los instaladores de Windows aún no están firmados.',
    'common.footerGithub': 'Código fuente en GitHub',
    'common.footerIssues': 'Informar de un problema',
    'common.footerLicense': 'Licencia MIT',
    'common.footerImprint': 'Aviso legal y privacidad (krocon.de)',
    'common.footerPrivacy':
      '© Marc Kronberg. Esta página no instala cookies ni carga nada desde otros servidores.',
    'common.chatAria': 'Conversación de ejemplo',
    'common.schemeDark': 'Oscuro',
    'common.schemeLight': 'Claro',
    'common.or': 'o',

    // Dynamic strings
    'dynamic.demoRowsOne': '{count} fila',
    'dynamic.demoRowsFew': '{count} filas',
    'dynamic.demoRowsMany': '{count} filas',
    'dynamic.demoRowsOther': '{count} filas',
    'dynamic.demoRowsOf': '{shown} de {total} filas',
    'dynamic.demoSelectHint':
      'Marca celdas: la barra de estado calcula los totales',
    'dynamic.demoCount': 'Cantidad {count}',
    'dynamic.demoStats':
      'Cantidad {count} · Suma {sum} · Prom. {avg} · Mín {min} · Máx {max}',

    // Shared scene snippets
    'scene.join': 'join',
    'scene.table': 'tabla',
    'scene.view': 'vista',
    'scene.twoConditions': '2 condiciones · valores enlazados',
    'scene.threeChanges': '3 cambios',
    'scene.editSummary': '1 editada · 1 nueva · 1 por borrar',
    'scene.previewSql': 'Vista previa SQL',
    'scene.writeCmdS': 'Guardar ⌘S',
    'scene.write': 'Guardar',
    'scene.planOp': 'operación',
    'scene.planRows': 'filas',
    'scene.planOwnTime': 'tiempo propio',
    'scene.planHintFull':
      'La mayor parte del tiempo se va en «Seq Scan on orders». Estimadas 900 filas, obtenidas 48.112: las estadísticas pueden estar desactualizadas.',
    'scene.planHintShort':
      'Estimadas 900 filas, obtenidas 48.112: las estadísticas pueden estar desactualizadas.',
    'scene.production': 'PRODUCCIÓN',
    'scene.asksBeforeWrite': 'pregunta antes de cualquier escritura',
    'scene.runOnLive': '¿Ejecutar en shop-live?',
    'scene.writesInTx':
      'La sentencia escribe. Se ejecuta en una transacción: verás cuántas filas afectó antes de confirmar.',
    'scene.cancel': 'Cancelar',
    'scene.run': 'Ejecutar',

    // index.html
    'index.heroEyebrow': 'cliente SQL · macOS · Windows · Linux',
    'index.heroTitle': 'Consulta. Lee. Cambia. {{accent:Confirma.}}',
    'index.heroLead':
      'Un cliente SQL para quienes mantienen las manos en el teclado. {{b:PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, ClickHouse, DuckDB y SQLite}} en una sola ventana; los resultados permanecen en el backend de Rust y la tabla solo trae las filas que miras.',
    'index.heroNote':
      'Gratis y de código abierto (MIT). Sin cuenta, sin telemetría.',
    'index.demoAria':
      'Demo interactiva de Schema Commander, simulada en tu navegador',
    'index.demoEditorAria': 'La sentencia',
    'index.demoRun': 'Ejecutar {{kbd:⌘↵}}',
    'index.demoTop': 'Mejores clientes',
    'index.demoOpen': 'Sin enviar',
    'index.demoMonth': 'Ingresos por mes',
    'index.demoFilterPlaceholder': 'Filtrar resultado … prueba «se» u «open»',
    'index.demoFilterAria': 'Filtrar las filas del resultado de prueba',
    'index.demoEmpty': 'Ninguna fila coincide con el filtro.',
    'index.demoHintTry':
      '{{b:Pruébalo:}} elige una consulta o tabla, pulsa una cabecera para ordenar, arrastra sobre celdas o escribe en el filtro.',
    'index.demoHintSim':
      'Simulado en tu navegador. La app real consulta una base real.',
    'index.marqueeAria': 'Lo que habla',
    'index.marqueeSsh': 'Túnel SSH',
    'index.marqueeTls': 'TLS con tu propia CA',
    'index.numbersEyebrow': 'lo que trae dentro',
    'index.numbersHeading':
      'Las filas se quedan en Rust. La ventana muestra una porción.',
    'index.numbersLead':
      'El backend guarda el resultado en memoria y, pasado un límite, en disco. Ordenar, filtrar, buscar, sumar y comparar ocurre allí, así que la ventana nunca carga más de lo que pinta.',
    'index.stat1': 'tipos de bases contra las que se prueban los controladores',
    'index.stat2': 'acciones, cada una con atajo configurable',
    'index.stat3': 'temas de color, todos WCAG AA, más los tuyos',
    'index.stat4': 'veces que pregunta «¿guardar?»: todo texto se respalda',
    'index.numbersNote':
      'Probado contra PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, ClickHouse, DuckDB, SQLite, CockroachDB, TimescaleDB y YugabyteDB, Trino, libSQL y Firebird; también se conecta a BigQuery, Snowflake, Db2 y Cloudflare D1. {{a:databases.html|Qué cambia entre ellas y qué falta comprobar}}',
    'index.tourEyebrow': 'de la pregunta a la respuesta, en seis pasos',
    'index.tourHeading':
      'De «¿dónde está ese pedido?» a la fila, y directo a la solución.',
    'index.step1DataTitle': 'query.sql · completado',
    'index.step1Eyebrow': 'completado',
    'index.step1Title': 'Conoce tu esquema. Incluso el join.',
    'index.step1P1':
      'Tablas tras {{code:FROM}}, las columnas de un alias tras {{code:o.}}, y tras {{code:JOIN}} toda la condición tomada de la clave foránea.',
    'index.step1P2':
      'Cada error se subraya justo donde señala la base de datos, con su código, detalle y sugerencia al lado.',
    'index.step2Eyebrow': 'tablas como tablas',
    'index.step2Title': 'Filtra, ordena y sigue la clave.',
    'index.step2P1':
      'Abre una tabla y fíltrala con condiciones; los valores siempre se enlazan como parámetros, nunca se escriben en el SQL. El orden corre en el servidor.',
    'index.step2P2':
      '{{kbd:F4}} sobre {{code:customer_id = 3}} muestra ese cliente, {{kbd:Alt+F7}} lista cada tabla que apunta a la fila con su recuento.',
    'index.step3DataTitle': 'products · 3 cambios',
    'index.step3Eyebrow': 'editar datos',
    'index.step3Title': 'Edita celdas. Nada se envía mientras escribes.',
    'index.step3P1':
      'Los cambios se acumulan con color: editados, nuevos, para borrar. Revísalos como SQL, deshazlos y escríbelos juntos en una sola transacción: todas las filas o ninguna.',
    'index.step3P2':
      'Si alguien modificó una fila mientras tanto, se avisa en lugar de sobrescribirla.',
    'index.step4DataTitle': 'query.sql · plan',
    'index.step4Eyebrow': 'plan de ejecución',
    'index.step4Title': 'Ve adónde se va el tiempo.',
    'index.step4P1':
      'El plan de cualquier base en una misma tabla en árbol: filas estimadas y reales, tiempo propio y total. La operación cara y la estimación errónea destacan con un aviso claro.',
    'index.step4P2':
      '«Con ejecución» lanza la consulta dentro de una transacción que luego se revierte.',
    'index.step5DataTitle': 'shop · diagrama ER',
    'index.step5Eyebrow': 'diagrama ER',
    'index.step5Title': 'El esquema en imagen.',
    'index.step5P1':
      'Un esquema completo o una tabla con sus vecinas. Se organiza solo, las tablas se mueven y el mismo contenido está disponible en listas.',
    'index.step5P2': 'Exporta como SVG, Mermaid o DBML.',
    'index.step6DataTitle': 'shop-live · producción',
    'index.step6Eyebrow': 'protección',
    'index.step6Title': 'Producción avisa. Y pregunta.',
    'index.step6P1':
      'Cada conexión recibe un nivel: libre, preguntar antes de escribir o solo lectura. El backend clasifica cada sentencia y la ventana solo plantea la pregunta.',
    'index.step6P2':
      'Las transacciones muestran el estado que informa el servidor; cerrar una pestaña con una abierta pide confirmación.',
    'index.step6More': 'Cada función en detalle',
    'index.moreEyebrow': 'el resto de la caja de herramientas',
    'index.moreHeading': 'Los detalles que echas de menos en otras apps.',
    'index.bento1Title': 'Parámetros',
    'index.bento1Desc':
      '{{code::name}}, {{code:${name}}}, {{code:?}} o {{code:$1}}: la app pide los valores al ejecutar, los recuerda por pestaña y los pasa al controlador. Un valor nunca entra en el SQL, el historial ni un registro.',
    'index.bento2Title': 'Cifras de la selección',
    'index.bento2Desc':
      'Marca celdas y la barra de estado las suma. Con exactitud: una suma {{code:NUMERIC(38,10)}} acierta hasta el último dígito.',
    'index.bento3Title': 'Ir a cualquier cosa',
    'index.bento3Desc':
      'Unas letras bastan para hallar una tabla, vista, rutina, columna, pestaña o conexión en todos los esquemas. Por inicios de palabra, incluso con erratas.',
    'index.bento4Title': 'Copiar como, exportar',
    'index.bento4Desc':
      'La selección en TSV, CSV, JSON, Markdown, HTML, {{code:INSERT}}, {{code:IN (…)}} o {{code:WHERE}}. Un resultado completo a archivo, también Excel y gzip, como tarea cancelable.',
    'index.bento5Title': 'Panel de valor',
    'index.bento5Desc':
      'El valor entero de una celda junto a la tabla: texto largo, JSON y XML formateados, binario en hexadecimal o como imagen. 50 MB en una celda siguen siendo manejables.',
    'index.bento6Glyph': '≠ resultado 1 · resultado 2',
    'index.bento6Title': 'Comparar dos resultados',
    'index.bento6Desc':
      'Por columnas clave o por posición, con tolerancias. Vuelve a ejecutar una consulta y mira qué cambió. Calculado en Rust, incluso con millones de filas.',
    'index.bento7Title': 'Consultas guardadas y fragmentos',
    'index.bento7Desc':
      'Archivos {{code:.sql}} normales en la carpeta que elijas, con nombre y etiquetas en un comentario inicial: fáciles de compartir con Git. {{code:sel}} + {{kbd:Tab}} despliega una consulta con marcadores.',
    'index.bento8Title': 'Importar un archivo',
    'index.bento8Desc':
      'Vista previa, mapeo por nombre y propuesta de {{code:CREATE TABLE}}. Se escribe con parámetros enlazados, todo o nada o por bloques.',
    'index.bento9Title': 'Copiar entre servidores',
    'index.bento9Desc':
      'Tablas de una conexión a otra, incluso entre motores distintos. Los tipos se convierten y cualquier pérdida se anuncia antes de empezar.',
    'index.bento10Title': 'Gráficos',
    'index.bento10Desc':
      'Líneas, barras y dispersión desde un resultado. Un millón de puntos se reducen en Rust sin perder un pico.',
    'index.dbEyebrow': 'siete controladores, once bases',
    'index.dbHeading': 'Tus bases de datos. También detrás de un túnel.',
    'index.dbLead':
      'Perfiles en carpetas con etiquetas de color y contraseñas solo en el llavero del sistema. Una conexión nace de una URL o de lo que DBeaver, DataGrip, {{code:.pgpass}} o {{code:.my.cnf}} ya conocen.',
    'index.flowAria':
      'PostgreSQL, MySQL y MariaDB, SQL Server y Oracle y ClickHouse llegan a Schema Commander directamente o mediante túnel SSH; los archivos SQLite y DuckDB se abren directamente',
    'index.flowPgSub': 'y tres parientes',
    'index.flowMysqlSub': 'un controlador, ambos sabores',
    'index.flowMssqlSub': 'lotes GO · bloques PL/SQL',
    'index.flowChSub': 'por HTTP · para leer',
    'index.flowSqliteSub': 'archivos · Parquet, CSV, JSON',
    'index.flowTunnel': 'TLS · Túnel SSH',
    'index.flowTunnelSub': 'clave de host verificada',
    'index.flowListPg':
      'y lo que habla su protocolo: CockroachDB, TimescaleDB, YugabyteDB',
    'index.flowListMssql':
      'lotes GO, bloques PL/SQL; Oracle sin Instant Client',
    'index.flowListCh': 'por HTTP, para leer y analizar',
    'index.flowListFb': 'controladores en Rust puro, sin cliente adicional',
    'index.flowListSqlite':
      'archivos en tu disco; DuckDB también lee Parquet, CSV y JSON',
    'index.flowListTunnel':
      'tu propia CA, certificado de cliente, clave de host verificada',
    'index.dbMore': 'Conexión, túneles y diferencias según la base',
    'index.aiEyebrow': 'lectura, para un asistente',
    'index.aiHeading': 'Deja que tu IA pregunte. Tú decides qué se ejecuta.',
    'index.aiLead':
      'Mediante el Model Context Protocol, un asistente en el mismo equipo lee la estructura, ejecuta consultas de lectura con límites y propone sentencias. Todo lo que escribe espera tu clic sobre SQL legible.',
    'index.aiNote':
      'Desactivado por defecto. Sin puerto abierto mientras está apagado. Cada conexión tiene su nivel.',
    'index.aiMore': 'Ocho herramientas, cuatro niveles, el modelo de seguridad',
    'index.chatMsg1': '¿Qué clientes no han hecho pedidos desde marzo?',
    'index.chatTool1': 'shop · public: 4 tablas',
    'index.chatTool3': 'solo lectura · 3 filas',
    'index.chatTool4': 'la sentencia, en una nueva pestaña',
    'index.chatMsg2':
      'Tres de ellos: Dana Kowalski, Emre Yilmaz y Hana Novak. Sus últimos pedidos son de febrero. La consulta quedó en una pestaña nueva por si quieres ajustarla.',
    'index.schemesEyebrow': 'tema = …',
    'index.schemesHeading': 'Diecisiete temas de color. Todos pasan WCAG AA.',
    'index.schemesLead':
      'Desde One Dark y Solarized Light hasta un C64. Editor y tabla siguen cada tema, «seguir al sistema» elige tu claro y tu oscuro, y un editor en vivo crea los tuyos.',
    'index.schemesAria': 'Tema de color',
    'index.schemeComment': '-- ingresos por país, este año',
    'index.schemeRows': '6 filas',
    'index.schemeStats': 'Cantidad 2 · Suma 22.347,25 · Prom. 11.173,63',
    'index.schemesNote':
      'Los colores de arriba son los valores reales de cada tema, no capturas de pantalla.',
    'index.platformsEyebrow': 'una app, tres sistemas',
    'index.platformsHeading': 'macOS, Windows y Linux.',
    'index.platformsLead':
      'Creada con Tauri, Rust y Angular. El editor es editlicious y las tablas son GuiExpert Table. Seis idiomas (inglés, alemán, francés, español, polaco y ruso), según el sistema o intercambiables en marcha.',
    'index.osMac':
      'Apple Silicon e Intel en una sola app universal, con barra de menús nativa.',
    'index.osWin':
      'La barra de menús la dibuja la ventana, con las mismas acciones y atajos.',
    'index.osWinPkg': 'instalador · .msi',
    'index.osLinux': 'Para escritorios con WebKitGTK.',
    'index.page1Desc': 'Todo lo que hace el cliente, capítulo a capítulo.',
    'index.page2Desc': 'Conexiones, túneles, protección, diferencias.',
    'index.page3Desc': 'MCP: qué puede hacer un asistente y qué no.',
    'index.page4Desc': 'Todos los atajos por sistema y preguntas.',
    'index.ctaReadSource': 'Ver el código fuente',

    // features.html
    'features.heroTitle': 'Todo lo que hace.',
    'features.heroLead':
      'Seis capítulos: escribir una sentencia, leer lo que vuelve, cambiar datos, entender un esquema, operar el servidor y hacer la app tuya.',
    'features.subnavAria': 'Capítulos',
    'features.ch1': '1 · Escribir',
    'features.ch2': '2 · Leer',
    'features.ch3': '3 · Cambiar',
    'features.ch4': '4 · Entender',
    'features.ch5': '5 · Operar',
    'features.ch6': '6 · La app',
    'features.writeEyebrow': 'capítulo 1 · escribir',
    'features.writeHeading': 'Un editor que conoce la base de datos.',
    'features.writeLead':
      'Pestañas que nunca preguntan si guardar, completado desde el catálogo y ejecución de la selección, la sentencia bajo el cursor o el script entero.',
    'features.runTitle': 'Ejecutar',
    'features.runTagline': 'La selección, la sentencia o el script.',
    'features.runP1':
      'Cada script se divide según las reglas de su base: comillas dólar en PostgreSQL, {{code:DELIMITER}} en MySQL, {{code:GO}} en SQL Server, bloques PL/SQL en Oracle. Cada sentencia abre una pestaña de resultado con título y filas; los mensajes incluyen tiempos.',
    'features.runP2':
      'Cancelar detiene la sentencia en el servidor sin cerrar la sesión. El límite de tiempo es opcional.',
    'features.runKeys':
      '{{kbd:Cmd/Ctrl+Enter}} sentencia · {{kbd:Cmd/Ctrl+Shift+Enter}} script · {{kbd:Cmd/Ctrl+.}} cancelar',
    'features.runPill2': '2 · status · 3 filas',
    'features.runPill3': '3 · ejecutando …',
    'features.compTitle': 'Completado',
    'features.compTagline': 'Tablas, columnas de un alias y el join.',
    'features.compP1':
      'Tras {{code:FROM}} aparecen tablas y vistas, tras {{code:o.}} las columnas de lo que representa {{code:o}}, tras {{code:JOIN}} la condición tomada de la clave foránea. Palabras clave y tipos corresponden a la base de la pestaña.',
    'features.compP2':
      '«Ir a cualquier cosa» localiza una tabla, vista, rutina, columna, pestaña o conexión en todos los esquemas con unas pocas letras.',
    'features.compKeys':
      '{{kbd:Ctrl+Space}} completar · {{kbd:Cmd/Ctrl+P}} ir a cualquier cosa',
    'features.errTitle': 'Errores donde ocurren',
    'features.errTagline': 'Subrayados en el editor, explicados al lado.',
    'features.errP1':
      'El punto que indica la base queda marcado y el cursor salta allí. Código, detalle y pista del servidor se muestran por separado, no en una línea interminable.',
    'features.errHint':
      '{{b:column "contry" does not exist}} · Pista: quizá quisiste decir «customers.country». · línea 1, columna 14',
    'features.fmtTitle': 'Formatear SQL',
    'features.fmtTagline':
      'Solo cambian espacios y mayúsculas de palabras clave. Verificado.',
    'features.fmtP1':
      'La selección, la sentencia o el script en un solo paso de deshacer. Mayúsculas de palabras clave, sangría, ancho de línea, comas y {{code:AND}}/{{code:OR}} se configuran con vista previa en vivo.',
    'features.fmtP2':
      'Cadenas, comentarios y nombres entrecomillados nunca se tocan: el formateador compara los tokens del resultado con los de tu texto y no lo altera si difieren.',
    'features.fmtKeys':
      '{{kbd:Cmd/Ctrl+Shift+F}} formatear · {{kbd:Cmd/Ctrl+/}} comentar',
    'features.fmtWin': 'antes · después',
    'features.mParamTitle': 'Parámetros',
    'features.mParamDesc':
      'Se piden al ejecutar, se recuerdan por pestaña y los enlaza el controlador. Repite con los mismos valores usando {{kbd:Cmd/Ctrl+Alt+Enter}}.',
    'features.mTabsGlyph': 'pestañas',
    'features.mTabsTitle': 'Pestañas que guardan su texto',
    'features.mTabsDesc':
      'Cada pestaña tiene su conexión y sesión. El texto se respalda al escribir y vuelve tras un reinicio o fallo.',
    'features.mSavedTitle': 'Consultas guardadas',
    'features.mSavedDesc':
      'Archivos normales en la carpeta que elijas, con nombre, descripción y etiquetas en un encabezado comentado. Panel lateral con búsqueda y vista previa.',
    'features.mSnipTitle': 'Fragmentos',
    'features.mSnipDesc':
      'Una palabra corta y {{kbd:Tab}} se convierten en una sentencia con marcadores. Un juego por base, más los tuyos.',
    'features.mHistGlyph': 'historial',
    'features.mHistTitle': 'Historial',
    'features.mHistDesc':
      'Cada sentencia con conexión, hora y resultado, con búsqueda. Se puede desactivar y borrar por completo.',
    'features.mSplitGlyph': 'dividir',
    'features.mSplitTitle': 'Dos grupos de pestañas',
    'features.mSplitDesc':
      'Lado a lado o apilados, resultado debajo o junto al editor, oculto o maximizado, más modo zen.',
    'features.readEyebrow': 'capítulo 2 · leer',
    'features.readHeading': 'Un resultado es más que una cuadrícula.',
    'features.readLead':
      'Se queda en el backend. La ventana pide la porción que dibuja y respuestas: ordenar, filtrar, buscar, sumar.',
    'features.cellsTitle': 'Celdas tal como son',
    'features.cellsTagline':
      'NULL no es una cadena vacía, y se ve distinto.',
    'features.cellsP1':
      'NULL, texto vacío, números, booleanos y binarios tienen aspecto propio; el tipo figura en la cabecera. Los caracteres de control se hacen visibles y los valores largos solo se cortan en pantalla.',
    'features.cellsP2':
      'Fija columnas a la izquierda, ocúltalas, muévelas o ajusta su ancho. La lista encuentra una entre 500 columnas por nombre. El diseño se recuerda por tabla.',
    'features.cellsKeys':
      '{{kbd:Cmd/Ctrl+K}} {{kbd:Cmd/Ctrl+C}} lista de columnas',
    'features.cellsWin': 'resultado 1 · 5 filas',
    'features.cellsEmpty': '(vacío)',
    'features.sortTitle': 'Ordenar, filtrar, buscar',
    'features.sortTagline': 'Sin volver a ejecutar la consulta.',
    'features.sortP1':
      'Una tabla se abre como vista de tabla: condiciones sobre columnas y {{code:ORDER BY}} corren en el servidor con valores enlazados. Cualquier otro resultado se filtra y ordena en el almacén del backend.',
    'features.sortP2':
      'Busca texto, palabra completa o expresión regular en todas las columnas o en una. Las primeras coincidencias salen al instante y {{kbd:F3}} las recorre.',
    'features.sortKeys':
      '{{kbd:Cmd/Ctrl+F}} en la tabla · {{kbd:Cmd/Ctrl+G}} ir a fila · {{kbd:Alt+↓}} siguiente valor distinto',
    'features.sortFind': 'Buscar',
    'features.sortHits': '3 de 12 coincidencias · columna id',
    'features.figTitle': 'Cifras de la selección',
    'features.figTagline': 'Cantidad, suma, media, mínimo y máximo. Exactos.',
    'features.figP1':
      'Marca celdas y la barra de estado calcula los valores como decimales en el backend: una suma {{code:NUMERIC(38,10)}} es exacta hasta el último dígito. En fechas muestra el rango; en texto, longitudes. Un clic copia la cifra.',
    'features.figP2':
      '«Resumir columna» añade los diez valores más frecuentes.',
    'features.figKeys':
      '{{kbd:Cmd/Ctrl+K}} {{kbd:Cmd/Ctrl+A}} resumir columna',
    'features.figRows': '4 filas',
    'features.figStats':
      'Cantidad 3 · Suma 5.571,55 · Prom. 1.857,18 · Mín 1.650,00 · Máx 2.117,45',
    'features.mValTitle': 'Panel de valor',
    'features.mValDesc':
      'El valor completo de la celda bajo el cursor: texto largo, JSON y XML formateados sin alterar dígitos, binario en hex o imagen, instantes en UTC.',
    'features.mRowGlyph': 'fila',
    'features.mRowTitle': 'Una fila como formulario',
    'features.mRowDesc':
      'Cada columna en una línea junto a la tabla, filtrable por nombre. Varias filas marcadas aparecen lado a lado destacando diferencias.',
    'features.mPinGlyph': 'fijar',
    'features.mPinTitle': 'Pestañas de resultado fijadas',
    'features.mPinDesc':
      'Fija un resultado para conservarlo en la siguiente ejecución, muévelo a su propia pestaña y compara dos por clave o posición.',
    'features.mChartTitle': 'Gráfico',
    'features.mChartDesc':
      'Líneas en el tiempo, barras y dispersión sugeridos según los tipos de columna. Zoom, tooltip, leyenda y exportación a SVG.',
    'features.mCopyTitle': 'Copiar como',
    'features.mCopyDesc':
      'TSV, CSV, JSON, Markdown, HTML, {{code:INSERT}}, {{code:IN (…)}}, {{code:WHERE}}. Generado por el backend con los literales de la base.',
    'features.mExpTitle': 'Exportar',
    'features.mExpDesc':
      'CSV, TSV, JSON, NDJSON, {{code:INSERT}}, Markdown, HTML, Excel y gzip opcional. Tarea con progreso que puedes detener.',
    'features.changeEyebrow': 'capítulo 3 · cambiar',
    'features.changeHeading': 'Ve la sentencia antes de ejecutarla.',
    'features.changeLead':
      'Todo lo que escribe se reúne primero, se muestra como SQL y se ejecuta en una transacción. La ventana nunca envía SQL propio: lo arma el backend con cada valor enlazado.',
    'features.editTitle': 'Editar datos',
    'features.editTagline': 'Celdas, filas y bloques desde una hoja de cálculo.',
    'features.editP1':
      'Edita celdas con {{kbd:F2}} o doble clic, con NULL y el valor por defecto a mano. Añade una fila, duplica filas, marca para borrar, pega un bloque o rellena hacia abajo.',
    'features.editP2':
      'Todo se escribe junto: borrados, cambios e inserciones. Cada sentencia debe afectar exactamente a una fila o todo se revierte. Si alguien cambió una fila antes, se informa.',
    'features.editKeys':
      '{{kbd:Cmd/Ctrl+S}} guardar · {{kbd:Cmd/Ctrl+Shift+I}} nueva fila · {{kbd:Cmd/Ctrl+D}} rellenar hacia abajo',
    'features.editWin': 'products · 3 cambios',
    'features.structTitle': 'Editar la estructura',
    'features.structTagline': 'Columnas, índices, claves y checks en formulario.',
    'features.structP1':
      'Las sentencias se muestran antes de ejecutarse, marcando los pasos que pueden perder datos. Cuando la base lo permite, corren en una transacción.',
    'features.structP2':
      'Nueva tabla, duplicar, vaciar, eliminar. La definición de una vista o rutina se abre como sentencia para reemplazarla.',
    'features.structWin': 'products · estructura',
    'features.structWarn2': 'puede recortar valores de más de 40 caracteres',
    'features.structWarn3': 'elimina una columna y sus datos',
    'features.mImpTitle': 'Importar un archivo',
    'features.mImpDesc':
      'Lectura en flujo en cualquier codificación común. Vista previa, mapeo por nombre y {{code:CREATE TABLE}} sugerido; todo o nada, o por bloques con archivo de errores.',
    'features.mTransferTitle': 'Copiar tablas',
    'features.mTransferDesc':
      'De una conexión a otra, incluso entre motores distintos, en flujo. Se mapean tipos, se nombran pérdidas y las tablas siguen el orden de sus claves foráneas.',
    'features.mTestTitle': 'Datos de prueba',
    'features.mTestDesc':
      'Un generador por columna sugerido por tipo, clave y nombre. La misma semilla produce las mismas filas; se respetan unicidad y claves foráneas.',
    'features.mTxTitle': 'Transacciones',
    'features.mTxDesc':
      'Una sesión por pestaña, auto-commit o manual. El estado llega del servidor, nunca adivinado, y cerrar una pestaña con transacción abierta pregunta.',
    'features.underEyebrow': 'capítulo 4 · entender',
    'features.underHeading': 'Qué hay dentro y cómo se relaciona.',
    'features.underLead':
      'Árbol de esquemas, detalles de cada objeto, relaciones navegables, diagrama, comparación y plan de ejecución.',
    'features.fkTitle': 'Seguir claves foráneas',
    'features.fkTagline':
      'De un pedido a su cliente, y de vuelta a todos sus pedidos.',
    'features.fkP1':
      '{{kbd:F4}} abre la fila referenciada: en la pestaña, en otra nueva o en vista rápida. {{kbd:Alt+F7}} lista las tablas que apuntan a la fila con recuentos. Varias filas a la vez, claves compuestas y recorrido adelante y atrás.',
    'features.fkP2':
      'Cuando la base no define una relación, añades la tuya.',
    'features.fkKeys':
      '{{kbd:F4}} seguir · {{kbd:Shift+F4}} vista rápida · {{kbd:Alt+←/→}} atrás, adelante',
    'features.fkRefBy': 'Referenciado por',
    'features.planTitle': 'Plan de ejecución',
    'features.planTagline': 'Una tabla en árbol para cada base de datos.',
    'features.planP1':
      'Devuelva lo que devuelva la base (JSON, XML o árbol de texto), se lee en un único modelo: filas estimadas y reales, tiempo propio y total, coste. Las pistas señalan lo llamativo.',
    'features.planP2':
      '«Con ejecución» ejecuta de verdad la sentencia dentro de una transacción revertida y tras el visto bueno de la protección de conexión.',
    'features.planKeys': '{{kbd:Cmd/Ctrl+K}} {{kbd:Cmd/Ctrl+X}} plan',
    'features.cmpTitle': 'Comparar dos esquemas',
    'features.cmpTagline': 'Lo que solo está aquí, solo allí o es distinto.',
    'features.cmpP1':
      'Dos esquemas, o un esquema frente a una instantánea guardada. Ambas definiciones se ven lado a lado y se abre un script de migración propuesto en una pestaña.',
    'features.cmpP2':
      'La app nunca ejecuta ese script por su cuenta. Cada paso con posible pérdida de datos aparece comentado y marcado.',
    'features.cmpWin': 'staging → producción',
    'features.cmpDanger': '-- PELIGRO: elimina la columna y sus datos',
    'features.cmpBar': '6 diferencias en 4 tablas',
    'features.mTreeGlyph': 'árbol',
    'features.mTreeTitle': 'Árbol de esquemas',
    'features.mTreeDesc':
      'Esquemas, tablas, vistas y rutinas de la conexión activa, con filtro y acciones en cada nodo. Los nombres se entrecomillan como pide la base.',
    'features.mDdlTitle': 'Detalles de objeto',
    'features.mDdlDesc':
      'Columnas, índices, restricciones, relaciones, privilegios, estadísticas y DDL para leer, copiar o abrir en una pestaña.',
    'features.mErTitle': 'Diagrama ER',
    'features.mErDesc':
      'Un esquema entero o una tabla con sus vecinas, dispuesto automáticamente. Exporta en SVG, Mermaid o DBML.',
    'features.mSearchTitle': 'Buscar en el servidor',
    'features.mSearchDesc':
      '¿Dónde aparece un texto? En las filas de todas las tablas con límites, y en las definiciones de vistas, rutinas, disparadores, checks y valores por defecto.',
    'features.opEyebrow': 'capítulo 5 · operar',
    'features.opHeading': 'El servidor, no solo sus tablas.',
    'features.opLead':
      'Quién está conectado, quién puede hacer qué y una copia antes de tocar nada.',
    'features.monTitle': 'Monitor del servidor',
    'features.monTagline': 'Sesiones, consultas activas, quién bloquea a quién.',
    'features.monP1':
      'Se actualiza a ritmo constante. Cancela una sentencia o cierra una sesión tras confirmar. Las sentencias de otros usuarios solo se muestran: nunca entran en el historial ni en un registro.',
    'features.monWin': 'shop-live · monitor',
    'features.monSec': 'segundos',
    'features.monBlocked': 'bloqueado por',
    'features.monSessions': '4 sesiones',
    'features.monState': '1 activa · 2 en espera',
    'features.monCancel': 'Cancelar sentencia …',
    'features.rightsTitle': 'Usuarios y permisos',
    'features.rightsTagline': 'Qué puede hacer cada uno y mediante qué rol.',
    'features.rightsP1':
      'Usuarios, roles y pertenencias en una matriz de tablas × permisos. Los cambios se reúnen como sentencias, marcando lo peligroso, y se ejecutan tras confirmar.',
    'features.rightsP2':
      'Una contraseña jamás se muestra: ni en vista previa, ni en historial ni en registros. PostgreSQL recibe un verificador SCRAM en lugar de la contraseña en claro.',
    'features.rightsWin': 'shop · permisos de «report»',
    'features.rightsTable': 'tabla',
    'features.rightsVia': '✓ vía readers',
    'features.rightsNew': '✓ nuevo',
    'features.mBackupTitle': 'Copia de seguridad y restauración',
    'features.mBackupDesc':
      'Con las herramientas propias de la base, halladas en el equipo y lanzadas sin shell; la contraseña nunca va como argumento. Un archivo SQLite se copia; una exportación SQL sencilla funciona sin herramientas.',
    'features.mProtGlyph': 'libre · preguntar · solo lectura',
    'features.mProtTitle': 'Protección',
    'features.mProtDesc':
      'Un nivel por conexión. El backend clasifica cada sentencia como lectura, escritura, DDL o peligrosa y lanza la confirmación.',
    'features.mAiTitle': 'Control IA',
    'features.mAiDesc':
      'Desactivado por defecto. Un asistente lee la estructura, ejecuta consultas de lectura y propone el resto. {{a:ai.html|Cómo funciona}}',
    'features.appEyebrow': 'capítulo 6 · la app',
    'features.appHeading': 'A tu manera.',
    'features.appLead':
      'Atajos, colores, idioma y disposición son ajustes que sobreviven a cada reinicio.',
    'features.mPalTitle': 'Paleta de comandos',
    'features.mPalDesc':
      'Cada función es una acción con nombre. La paleta la encuentra y el menú la muestra con su atajo actual.',
    'features.mKeysTitle': 'Tus atajos',
    'features.mKeysDesc':
      'Un mapa de teclas por sistema y un editor para tus propios atajos, incluidos acordes. {{a:keyboard.html|Los predeterminados}}',
    'features.mSchemesGlyph': '17 + los tuyos',
    'features.mSchemesTitle': 'Temas de color',
    'features.mSchemesDesc':
      'Fijo o siguiendo al sistema. Editor en vivo para cada color con avisos de contraste, importación y exportación.',
    'features.mLangTitle': 'Seis idiomas',
    'features.mLangDesc':
      'Inglés, alemán, francés, español, polaco y ruso — detectado del sistema o cambiado con la app abierta.',
    'features.mSettingsTitle': 'Ajustes',
    'features.mSettingsDesc':
      'Un único diálogo con búsqueda, restablecimiento por valor, exportación e importación.',
    'features.mMenuGlyph': 'menú',
    'features.mMenuTitle': 'Menús',
    'features.mMenuDesc':
      'Barra de menús nativa en macOS, dibujada por la ventana en otros sistemas, y menús contextuales. Todos hechos con las mismas acciones.',

    // databases.html
    'db.heroEyebrow': 'a …',
    'db.heroTitle': 'Tus bases de datos, tal como son.',
    'db.heroLead':
      'Servidores por su propio protocolo o por HTTP, dos bases que viven en un archivo y tres parientes de PostgreSQL que la app reconoce sola. Cada dialecto mantiene sus reglas: comillas, separadores, planes, transacciones.',
    'db.kindsEyebrow': 'diecinueve tipos de bases',
    'db.kindsHeading': 'Lo que habla.',
    'db.pgDesc':
      'Comillas dólar en scripts, {{code:EXPLAIN}} en JSON, sesiones de solo lectura en el servidor y roles con SCRAM.',
    'db.mysqlDesc':
      '{{code:DELIMITER}} en scripts, comillas invertidas para nombres y usuarios con host. Un controlador para MySQL y MariaDB.',
    'db.mariaDesc':
      'Reconocido por lo que responde el servidor. También detecta sus propias herramientas ({{code:mariadb-dump}}, {{code:mariadb}}).',
    'db.mssqlDesc':
      '{{code:GO}} separa lotes, nombres entre corchetes, planes en XML, inicios de sesión y usuarios.',
    'db.mssqlTag': 'exportación SQL sencilla',
    'db.sqliteDesc':
      'Un archivo en tu disco. Y una base de demostración en memoria, lista desde el primer arranque para probar todo sin servidor.',
    'db.sqliteTag': 'copia del archivo',
    'db.pgRelDesc':
      'Hablan el protocolo de PostgreSQL. La app descubre quién responde y se adapta: cancelación, estado de transacción, catálogo.',
    'db.pgRelTag': 'conectar como PostgreSQL',
    'db.oracleDesc':
      'Controlador en Rust puro: sin Instant Client que instalar. Los bloques PL/SQL terminan en una línea con {{code:/}} y las fechas se enlazan como fechas. Ejecutar, explorar, detalles con DDL, editar filas, buscar.',
    'db.notYetTag': 'planes, monitor, permisos: aún no',
    'db.chDesc':
      'Mediante su interfaz HTTP, para leer y analizar: ejecutar, cancelar, explorar, filtrar y buscar. Sin transacciones ni claves únicas, así que no se editan filas en la cuadrícula.',
    'db.readAnalyseTag': 'leer y analizar',
    'db.duckDesc':
      'Integrado. Un archivo o {{code::memory:}}, y {{code:SELECT * FROM \'sales.parquet\'}} funciona sin más. No descarga nada: las extensiones nunca se cargan solas.',
    'db.trinoDesc':
      'Por HTTP, un perfil por catálogo: ejecutar, cancelar, explorar, filtrar y buscar. El controlador mantiene la sesión en solo lectura; los valores pasan como literales verificados porque el protocolo no enlaza parámetros.',
    'db.libsqlDesc':
      'El dialecto de SQLite detrás de un servidor: todo lo que sirve para un archivo SQLite salvo copiar el archivo como respaldo. Un latido mantiene viva la transacción abierta.',
    'db.libsqlTag': 'token sobre TLS',
    'db.d1Desc':
      'Sobre la API REST de Cloudflare con token API: ejecutar y leer en dialecto SQLite. Una petición por sentencia, así que no hay transacciones ni edición de filas.',
    'db.d1Tag': 'aún no probado contra Cloudflare',
    'db.fbDesc':
      'Controlador en Rust puro. Ejecutar, cancelar, explorar, detalles, editar filas y buscar; los valores {{code:NUMERIC}} conservan cada dígito y {{code:SET TERM}} divide scripts.',
    'db.bqDesc':
      'Sobre la API REST de Google con la clave de una cuenta de servicio: ejecutar, cancelar, explorar datasets, filtrar y buscar. Ojo al coste: una vista de tabla lee la tabla.',
    'db.bqTag': 'comprobado solo contra el emulador',
    'db.sfDesc':
      'Sobre su SQL API con token de acceso programático o par de claves: ejecutar, cancelar, explorar, filtrar y buscar con el almacén y rol predeterminados del usuario.',
    'db.sfTag': 'aún no probado con una cuenta real',
    'db.db2Desc':
      'Db2 para Linux, UNIX y Windows con controlador en Rust puro: sin cliente IBM. Ejecutar, cancelar, explorar, filtrar y buscar; cada sentencia se confirma al ejecutarse.',
    'db.db2Tag': 'aún nunca ejecutado contra un servidor',
    'db.kindsNote':
      'Los controladores se prueban contra servidores reales en contenedores; SQLite y DuckDB corren dentro de las pruebas. Las excepciones figuran en sus tarjetas: Cloudflare D1, Snowflake y Db2 se escribieron a partir de su documentación, y BigQuery corrió contra su emulador.',
    'db.connectEyebrow': 'un perfil',
    'db.connectHeading': 'Conectar.',
    'db.connectLead':
      'Una conexión es un perfil: dónde, como quién y con qué seguridad. Los perfiles se organizan en carpetas, llevan un color que marca sus pestañas y nunca guardan secretos.',
    'db.keychainTitle': 'Contraseñas en el llavero',
    'db.keychainTagline': 'No en un archivo. No en una exportación.',
    'db.keychainP':
      'Tras un acceso correcto, la contraseña pasa al llavero del sistema: Llavero en macOS, Administrador de credenciales en Windows y Secret Service en Linux. Cualquiera puede leer el archivo de perfiles sin obtener secreto alguno.',
    'db.keychainComment': '// nunca hay contraseñas aquí',
    'db.sshTitle': 'Túnel SSH',
    'db.sshTagline':
      'Para la base que no está en Internet. Casi ninguna lo está.',
    'db.sshP':
      'Inicia sesión con el agente SSH, una clave o contraseña. La clave del host se contrasta con {{code:known_hosts}}; si es desconocida pide confirmar su huella, y si cambió se rechaza. {{code:~/.ssh/config}} se lee para hosts y usuarios sin ejecutar nada en él.',
    'db.sshWin': 'shop-live · túnel',
    'db.sshComment': '# tú → bastión → base de datos',
    'db.tlsTitle': 'TLS, tal como lo exige tu servidor',
    'db.tlsTagline': 'De «desactivado» a «verificar todo».',
    'db.tlsP':
      'Elige el modo por conexión, aporta tu propia autoridad certificadora y un certificado de cliente si el servidor lo pide. Los mismos ajustes se pasan a las herramientas de respaldo para que cada volcado sea igual de seguro.',
    'db.tlsMode': 'verificar el certificado y el nombre del host',
    'db.tlsConnected': 'conectado',
    'db.tlsStatus':
      'PostgreSQL · certificado y nombre de host verificados · vía bastion.example.com',
    'db.mUrlTitle': 'Desde una URL',
    'db.mUrlDesc':
      'Pega una URL de conexión y el perfil se rellena solo. Si incluye contraseña, va al llavero, no al perfil.',
    'db.mToolsTitle': 'Desde otras herramientas',
    'db.mToolsDesc':
      'Lee las conexiones de DBeaver y DataGrip, además de {{code:.pgpass}}, {{code:pg_service.conf}}, {{code:.my.cnf}} y el entorno.',
    'db.mExportGlyph': 'exportar',
    'db.mExportTitle': 'Llévalos contigo',
    'db.mExportDesc':
      'Exporta tus perfiles a un archivo e impórtalos en otro equipo. Sin contraseñas.',
    'db.protEyebrow': 'el accidente',
    'db.protHeading': 'Protección para producción.',
    'db.protLead':
      'Cada conexión tiene un nivel. El backend clasifica cada sentencia como lectura, escritura, DDL o peligrosa y decide; la ventana solo muestra la confirmación.',
    'db.lvFreeGlyph': 'libre',
    'db.lvFreeTitle': 'Libre',
    'db.lvFreeDesc':
      'Solo lo peligroso pregunta antes: un {{code:DELETE}} o {{code:UPDATE}} sin {{code:WHERE}}, un {{code:DROP}} o un {{code:TRUNCATE}}.',
    'db.lvAskGlyph': 'preguntar',
    'db.lvAskTitle': 'Preguntar',
    'db.lvAskDesc':
      'Todo salvo leer pregunta antes. Para lo peligroso escribes el nombre de la conexión.',
    'db.lvRoGlyph': 'solo lectura',
    'db.lvRoTitle': 'Solo lectura',
    'db.lvRoDesc':
      'Solo se ejecutan lecturas. Editar, importar, copiar encima y restaurar se rechazan en el backend.',
    'db.protNote':
      'El mismo control protege todo lo que escribe: editor, cuadrícula, cambios de estructura, importación, copia de tablas, datos de prueba, permisos y cierre de sesiones.',
    'db.diffEyebrow': 'dialecto',
    'db.diffHeading': 'Qué cambia y cómo lo resuelve la app.',
    'db.rowSplit': 'Los scripts se dividen en',
    'db.t1SplitPg': '{{code:;}}, con comillas dólar',
    'db.t1SplitMysql': '{{code:;}} y {{code:DELIMITER}}',
    'db.t1SplitMssql': '{{code:;}} y {{code:GO}}',
    'db.rowQuote': 'Los nombres se citan como',
    'db.rowParams': 'Parámetros',
    'db.t1Params':
      '{{code::name}}, {{code:${name}}}, {{code:?}}, {{code:$1}}: las formas válidas se ajustan por conexión; el controlador enlaza los valores',
    'db.rowAiRo': 'Solo lectura, para un asistente',
    'db.t1RoPg': 'transacción de solo lectura en el servidor',
    'db.t1RoMysql': 'sesión de solo lectura en el servidor',
    'db.t1RoMssql': 'una transacción que se revierte',
    'db.rowBackup': 'Copia y restauración',
    'db.t1BkMysql': 'mysqldump o mariadb-dump, mysql',
    'db.t1BkMssql': 'exportación SQL sencilla',
    'db.t1BkSqlite': 'copia del archivo',
    'db.rowNoTools': 'Sin herramientas',
    'db.t1NoTools': 'exportación SQL sencilla creada por la app y su restauración',
    'db.t2SplitOracle': '{{code:;}}, bloques PL/SQL en una línea con {{code:/}}',
    'db.t2SplitCh': '{{code:;}}, con escapes de barra invertida',
    'db.t2SplitDuck': '{{code:;}}, con comillas dólar',
    'db.rowBind': 'Los valores se enlazan como',
    'db.t2BindOracle': '{{code::1}}, fecha como fecha',
    'db.t2RoOracle': 'una transacción que se revierte',
    'db.t2RoCh': '{{code:readonly = 1}} en la sesión del servidor',
    'db.t2RoDuck': 'solo estructura: una consulta allí podría leer cualquier archivo',
    'db.rowTx': 'Transacciones',
    'db.t2TxOracle': 'auto-commit de la app o manual',
    'db.t2TxCh': 'ninguna',
    'db.t2TxDuck': 'sí, una base compartida por todas las pestañas de un perfil',
    'db.rowMissing': 'Aún no disponible',
    'db.t2MissOracle': 'plan, monitor, permisos, editar estructura, respaldo',
    'db.t2MissCh': 'editar filas, importar, copiar tablas, plan, monitor, permisos',
    'db.t2MissDuck': 'plan, editar estructura',
    'db.diffNote':
      'Planes, detalles de objetos, DDL, diagrama ER, comparación de esquemas, monitor y permisos consultan el catálogo de cada base con parámetros enlazados. Lo que una base aún no ofrece se oculta en sus conexiones en vez de fallar.',

    // ai.html
    'ai.heroEyebrow': 'lectura, para un asistente',
    'ai.heroTitle': 'Tu IA pregunta. Tú decides qué se ejecuta.',
    'ai.heroLead':
      'Mediante el {{a:https://modelcontextprotocol.io|Model Context Protocol}}, un asistente como Claude Code usa la app abierta: lee la estructura, lanza consultas de lectura dentro de límites y propone el resto. {{b:Desactivado por defecto.}}',
    'ai.chatMsg1': 'El informe de pedidos va lento. ¿Por qué?',
    'ai.chatTool1': 'orders: 6 columnas, 1 índice',
    'ai.chatTool2': 'Seq Scan on orders, 48.112 filas',
    'ai.chatMsg2':
      'El informe filtra por {{mono:placed_at}} y no tiene índice. Propuse uno: verás la sentencia en la app y solo se ejecutará si pulsas «Ejecutar».',
    'ai.levelsEyebrow': 'conexión WHEN …',
    'ai.levelsHeading': 'Cuatro niveles, por conexión.',
    'ai.levelsLead':
      'Lo que puede hacer un asistente se decide en el backend, conexión por conexión. El asistente nunca abre una conexión: trabaja sobre las que tú abriste.',
    'ai.lv1Glyph': 'apagado',
    'ai.lv1Title': 'Desactivado',
    'ai.lv1Desc':
      'Nada. La conexión ni siquiera se nombra. Es el valor predeterminado y lo sigue siendo en toda conexión protegida hasta que indiques lo contrario.',
    'ai.lv2Glyph': 'estructura',
    'ai.lv2Title': 'Solo estructura',
    'ai.lv2Desc':
      'Esquemas, tablas, columnas, claves y DDL. No se ejecuta ninguna sentencia del asistente, ni siquiera un plan: sus estimaciones provienen de los datos.',
    'ai.lv3Glyph': 'lectura',
    'ai.lv3Title': 'Consultas de lectura',
    'ai.lv3Desc':
      'Una sentencia de lectura por llamada, en una sesión de solo lectura en el servidor, durante 30 segundos como máximo y dentro de los límites inferiores.',
    'ai.lv4Glyph': 'proponer',
    'ai.lv4Title': 'Escritura como propuesta',
    'ai.lv4Desc':
      'El asistente puede proponer sentencias que escriben. Cada una se te muestra y solo se ejecuta tras tu clic. Una conexión de solo lectura jamás escribe, ni siquiera así.',
    'ai.toolsHeading': 'Ocho herramientas.',
    'ai.colTool': 'Herramienta',
    'ai.colNeeds': 'Requiere',
    'ai.colDoes': 'Qué hace',
    'ai.needStructure': 'estructura',
    'ai.needRead': 'lectura',
    'ai.needReadPropose': 'lectura / proponer',
    'ai.t1Desc': 'Versión y límites',
    'ai.t2Desc':
      'Id, nombre, tipo, abierta o no, nivel. Sin host, usuario ni contraseña',
    'ai.t3Desc': 'Los esquemas o los objetos de un esquema',
    'ai.t4Desc': 'Columnas, claves, relaciones y DDL',
    'ai.t5Desc': '{{b:Una}} sentencia de lectura, limitada',
    'ai.t6Desc': 'El plan estimado, sin ejecución',
    'ai.t7Desc': 'Texto en una pestaña nueva. Nada se ejecuta',
    'ai.t8Desc': 'Una propuesta para ti. Solo corre tras tu clic',
    'ai.readingEyebrow': 'doble',
    'ai.readingHeading': 'Qué significa «lectura».',
    'ai.readingLead':
      'Dos cerraduras, no una. La sentencia debe clasificarse como lectura por la misma comprobación que protege producción. Y corre en una sesión propia a la que el {{b:servidor}} solo permite leer.',
    'ai.r1Title': 'Transacciones de solo lectura',
    'ai.r1Desc':
      '{{code:default_transaction_read_only}} en la sesión del asistente.',
    'ai.r2Title': 'Sesión de solo lectura',
    'ai.r2Desc': '{{code:SET SESSION TRANSACTION READ ONLY}}.',
    'ai.r3Desc': 'El pragma se activa para la llamada y se revierte después.',
    'ai.r4Title': 'Revertida',
    'ai.r4Desc':
      'No tienen ese interruptor de sesión: la sentencia corre en una transacción que se revierte.',
    'ai.r5Desc':
      'Fijado en la sesión del servidor sin poder quitarse. Las funciones de tabla hacia fuera ({{code:url}}, {{code:file}}, {{code:remote}}) no cuentan como lectura.',
    'ai.r6Title': 'Solo estructura',
    'ai.r6Desc':
      'Una consulta allí podría leer cualquier archivo del equipo, así que no se ejecuta ninguna para un asistente.',
    'ai.r7Glyph': 'una sentencia',
    'ai.r7Title': 'Sin control de sesión',
    'ai.r7Desc':
      '{{code:BEGIN}}, {{code:COMMIT}}, {{code:USE}}, {{code:SET}} y similares no cuentan como lectura.',
    'ai.r8Title': 'Un límite de tiempo',
    'ai.r8Desc': 'Una llamada termina tras treinta segundos como máximo.',
    'ai.limitsHeading': 'Lo que puede salir.',
    'ai.limitsLead':
      'Todo lo que lee un asistente va al asistente y con él a su proveedor. Por eso la respuesta está acotada y puedes ver cada llamada.',
    'ai.stat1': 'filas por respuesta por defecto, 1.000 como máximo',
    'ai.stat2': 'caracteres por respuesta por defecto',
    'ai.stat3': 'caracteres por valor; luego se recorta y se indica',
    'ai.stat4': 'token entre el auxiliar del asistente y la app',
    'ai.faq1Q': 'Columnas ocultas',
    'ai.faq1P1':
      'Las columnas cuyo {{b:nombre}} contiene {{code:password}}, {{code:passwd}}, {{code:pwd}}, {{code:secret}}, {{code:token}}, {{code:api_key}}, {{code:private_key}}, {{code:credential}} o un patrón propio vuelven como {{code:[hidden]}}.',
    'ai.faq1P2':
      'Es un filtro sobre nombres y lo deja claro: un alias ({{code:SELECT password AS x}}) o una expresión lo evita. Si necesitas certeza absoluta, pon la conexión en «solo estructura» o asigna al asistente un usuario sin permisos sobre esas columnas.',
    'ai.faq2Q': 'Propuestas',
    'ai.faq2P1':
      '{{code:propose_query}} te muestra la sentencia, la conexión y el motivo del asistente como texto plano. «Ejecutar» abre una pestaña y ejecuta la sentencia como si la hubieras escrito tú: con la protección de la conexión y en tu historial. El asistente solo sabe si aceptaste, cuántas filas se vieron afectadas o el inicio del error.',
    'ai.faq2P2':
      'Hay un diálogo por propuesta, «Ejecutar» permanece deshabilitado un instante para evitar clics accidentales y a los cinco minutos caduca. Se rechazan sentencias con caracteres invisibles o bidireccionales: lo que lees es lo que corre.',
    'ai.faq3Q': 'Ver qué ocurre',
    'ai.faq3P1':
      'La barra de estado muestra «IA conectada» mientras haya un asistente activo. El diálogo guarda un registro en memoria de cada llamada: herramienta, conexión, sentencia, filas y resultado. «Desconectar» corta a todos los asistentes; desactivar el control cierra el puerto y elimina el archivo del token.',
    'ai.faq4Q': 'Los datos no son instrucciones',
    'ai.faq4P1':
      'El texto de una base (valores, nombres, comentarios) puede fingir ser una instrucción para el asistente. La app nunca ejecuta lo que aparece en datos y señala al asistente que son solo datos. Que el asistente lo respete no depende de la app; por eso cualquier escritura exige tu clic sobre SQL que tú lees.',
    'ai.faq5Q': 'Errores',
    'ai.faq5P1':
      'Si falla una sentencia que menciona un patrón oculto, el asistente solo sabe que falló: un mensaje de error puede citar valores.',
    'ai.setupHeading': 'Configúralo en cuatro pasos.',
    'ai.step1': '{{b:1.}} Menú {{b:Esquema → Control IA (MCP) …}}, actívalo.',
    'ai.step2': '{{b:2.}} Elige por conexión qué puede hacer un asistente.',
    'ai.step3':
      '{{b:3.}} «Copiar comando para Claude Code» y ejecútalo en un terminal, o copia la entrada para el archivo de configuración de otro asistente.',
    'ai.step4':
      '{{b:4.}} «Probar la conexión» inicia el auxiliar igual que un asistente y consulta a la app a través de él.',
    'ai.setupNote1':
      'El auxiliar {{code:schema-commander-mcp}} acompaña a la app. Habla MCP por stdio, no conoce ninguna base y no escribe nada en disco.',
    'ai.codeComment1': '# en un terminal',
    'ai.codeComment2': '# cómo se comunican las piezas',
    'ai.setupNote2':
      'La app escucha solo mientras el control está activo, únicamente en {{code:127.0.0.1}} y en un puerto aleatorio. Puerto y token están en un archivo que solo tu usuario puede leer.',
    'ai.ctaTechNotes': 'Notas técnicas',

    // keyboard.html
    'kb.heroEyebrow': 'teclas',
    'kb.heroTitle': 'Manos en el teclado.',
    'kb.heroLead':
      'Cada función de la app es una acción. Una acción tiene nombre, sitio en el menú, entrada en la paleta de comandos ({{kbd:Cmd/Ctrl+Shift+P}}) y un atajo personalizable.',
    'kb.shortcutsEyebrow': 'atajos por sistema',
    'kb.shortcutsHeading': 'Los predeterminados.',
    'kb.shortcutsLead':
      'Dos pulsaciones seguidas forman un acorde: {{kbd:⌘K}} {{kbd:⌘X}} significa pulsar una y luego la otra. Cambia cualquiera en el editor de atajos, {{kbd:Cmd/Ctrl+K}} {{kbd:Cmd/Ctrl+S}}. Las teclas propias del editor (copiar, pegar, deshacer, buscar) se quedan en el editor.',
    'kb.filterPlaceholder': 'Filtrar … prueba «plan» o «resultado»',
    'kb.filterAria': 'Filtrar los atajos',
    'kb.colAction': 'Acción',
    'kb.none':
      'Ningún atajo coincide. Puede que la acción exista sin tecla predeterminada: búscala en la paleta de comandos.',
    'kb.note':
      'Las acciones sin atajo predeterminado no aparecen aquí. Todas están en la paleta de comandos y en el menú.',
    'kb.widgetsEyebrow': 'foco',
    'kb.widgetsHeading': 'Dónde actúa cada tecla.',
    'kb.widgetsLead':
      'Un atajo nunca te sorprende en el sitio equivocado: las teclas simples no disparan acciones mientras escribes y la cuadrícula tiene sus propios atajos.',
    'kb.w1Glyph': 'editor',
    'kb.w1Title': 'En el editor SQL',
    'kb.w1Desc':
      'Copiar, cortar, pegar, seleccionar todo, deshacer, buscar ({{kbd:Cmd/Ctrl+F}}, {{kbd:F3}}) y completado ({{kbd:Ctrl+Space}}) pertenecen al editor. Las teclas simples y AltGr son siempre texto.',
    'kb.w2Glyph': 'cuadrícula',
    'kb.w2Title': 'En un resultado',
    'kb.w2Desc':
      'Flechas, {{kbd:Shift}} + flechas para un rango, {{kbd:Cmd/Ctrl+F}} busca en el resultado (no en el editor), {{kbd:F2}} edita una celda, {{kbd:F4}} sigue una clave foránea.',
    'kb.w3Glyph': 'árbol · menú · diálogo',
    'kb.w3Title': 'En listas, menús y diálogos',
    'kb.w3Desc':
      'Árboles, menús, listas y divisores siguen las prácticas ARIA: flechas, {{kbd:Inicio}}, {{kbd:Fin}}, escribir para buscar y {{kbd:Esc}} para cerrar.',
    'kb.faqEyebrow': 'preguntas',
    'kb.faqHeading': 'Preguntas frecuentes.',
    'kb.faq1Q': '¿Dónde están mis contraseñas?',
    'kb.faq1P':
      'En el llavero de tu sistema (Llavero en macOS, Administrador de credenciales en Windows, Secret Service en Linux) o en ningún sitio: una conexión puede pedirla cada vez. El archivo de perfiles nunca guarda secretos, y exportarlo tampoco.',
    'kb.faq2Q': '¿La aplicación envía algo a algún sitio?',
    'kb.faq2P':
      'No. No hay cuenta, telemetría ni comprobación de actualizaciones. La app solo habla con las bases a las que la conectas y con un servidor SSH si configuras un túnel. El control IA permanece apagado hasta que lo activas y solo escucha en tu equipo.',
    'kb.faq3Q': '¿Qué pasa con mi texto si la app se cierra de golpe?',
    'kb.faq3P':
      'Cada pestaña se respalda instantes después de escribir. Tras reiniciar o tras un cierre inesperado vuelven todas las pestañas con su texto, conexión y cursor. Por eso nunca pregunta «¿guardar?». Una pestaña de archivo {{code:.sql}} se guarda ahí con {{kbd:Cmd/Ctrl+S}} conservando su codificación.',
    'kb.faq4Q': '¿Puedo romper producción por accidente?',
    'kb.faq4P':
      'Mucho más difícil. Asigna un nivel de protección: «preguntar» pide confirmación antes de todo lo que no sea lectura, y «solo lectura» bloquea todo lo demás. La sentencia se clasifica en el backend, no en la ventana. Editar datos, importar, copiar tablas y cambiar estructura pasan por el mismo control.',
    'kb.faq5Q': '¿Qué tamaño puede tener un resultado?',
    'kb.faq5P':
      'El backend conserva los resultados primero en memoria y, pasado un límite configurable, en disco. La cuadrícula solo pide las filas en pantalla. Ordenar, filtrar, buscar y las cifras de selección trabajan sobre el resultado guardado sin reejecutar la consulta.',
    'kb.faq6Q': '¿Por qué Windows muestra un aviso al abrir la app?',
    'kb.faq6P':
      'La app de macOS está firmada con un Apple Developer ID y notarizada por Apple, así que se abre como cualquier otra app. Los instaladores de Windows aún no están firmados, así que SmartScreen no reconoce al editor: elige «Más información» y «Ejecutar de todas formas». El código de cada versión está en su etiqueta de GitHub y los paquetes se generan allí con un flujo público.',
    'kb.faq7Q': '¿Con qué está construida?',
    'kb.faq7P':
      'Tauri 2 con backend en Rust y ventana en Angular. El editor SQL es {{a:https://krocon.de/products/editlicious/|editlicious}} y las tablas usan {{a:https://gui.expert|GuiExpert Table}}. Cada paquete incluye las licencias de sus componentes; Ayuda → Acerca de las muestra.',
  };

  TRANSLATIONS.pl = {
    // Page metadata
    'meta.index.title':
      'Schema Commander – klient SQL obsługiwany klawiaturą dla macOS, Windows i Linux',
    'meta.index.description':
      'Schema Commander to szybki, obsługiwany klawiaturą klient SQL dla PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, ClickHouse, DuckDB i SQLite: edytor z podpowiedziami, wyniki w Rust, edycja z podglądem, plany, diagramy ER, sterowanie AI. Darmowy i open source (MIT).',
    'meta.index.ogTitle': 'Schema Commander – pytaj, czytaj, zmieniaj, zatwierdzaj',
    'meta.index.ogDescription':
      'Klient SQL obsługiwany klawiaturą dla macOS, Windows i Linux. PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, ClickHouse, DuckDB, SQLite. Darmowy i open source.',
    'meta.features.title': 'Funkcje – Schema Commander',
    'meta.features.description':
      'Wszystko, co robi Schema Commander: pisanie SQL z podpowiedziami i formatowaniem, czytanie dużych wyników, edycja danych z podglądem, plany, diagramy i porównywanie schematów, kopie zapasowe, import, monitor i uprawnienia.',
    'meta.features.ogTitle': 'Funkcje – Schema Commander',
    'meta.features.ogDescription':
      'Pisanie SQL z podpowiedziami i formatowaniem, duże wyniki, edycja z podglądem, plany zapytań, diagramy ER, porównywanie schematów, kopie, monitor i uprawnienia.',
    'meta.databases.title': 'Bazy danych i połączenia – Schema Commander',
    'meta.databases.description':
      'Schema Commander łączy się z PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, ClickHouse, Trino, Firebird, BigQuery, Snowflake, Db2, DuckDB i SQLite oraz CockroachDB, TimescaleDB, YugabyteDB, libSQL/Turso i Cloudflare D1: profile, pęk kluczy, tunele SSH, TLS, import i ochrona produkcji.',
    'meta.databases.ogTitle': 'Bazy danych i połączenia – Schema Commander',
    'meta.databases.ogDescription':
      'Dziewiętnaście rodzajów baz, profile w folderach, pęk kluczy systemu, tunele SSH, TLS, import połączeń i ochrona produkcji.',
    'meta.ai.title': 'Sterowanie AI przez MCP – Schema Commander',
    'meta.ai.description':
      'Asystent AI na tym samym komputerze może korzystać ze Schema Commandera przez Model Context Protocol: czytać strukturę, uruchamiać zapytania w trybie odczytu z limitami i proponować polecenia do zatwierdzenia. Osiem narzędzi, cztery poziomy na połączenie, domyślnie wyłączone.',
    'meta.ai.ogTitle': 'Sterowanie AI przez MCP – Schema Commander',
    'meta.ai.ogDescription':
      'Osiem narzędzi MCP, cztery poziomy na połączenie, wymuszony tryb tylko do odczytu i potwierdzenie każdego zapisu. Domyślnie wyłączone.',
    'meta.keyboard.title': 'Klawiatura i pytania – Schema Commander',
    'meta.keyboard.description':
      'Wszystkie domyślne skróty klawiszowe Schema Commandera dla macOS, Windows i Linux oraz odpowiedzi na najczęstsze pytania.',
    'meta.keyboard.ogTitle': 'Klawiatura i pytania – Schema Commander',
    'meta.keyboard.ogDescription':
      'Wszystkie domyślne skróty klawiszowe Schema Commandera dla macOS, Windows i Linux oraz odpowiedzi na częste pytania.',

    // Common UI
    'common.skip': 'Przejdź do treści',
    'common.navAria': 'Strony',
    'common.navFeatures': 'Funkcje',
    'common.navDatabases': 'Bazy danych',
    'common.navAi': 'Sterowanie AI',
    'common.navKeyboard': 'Klawiatura',
    'common.navDownload': 'Pobierz',
    'common.langLabel': 'Język',
    'common.allFeatures': 'Wszystkie funkcje',
    'common.ctaHeading': 'Uruchom go.',
    'common.ctaDownloadGh': 'Pobierz z GitHuba',
    'common.ctaNote':
      'Darmowy i open source na licencji MIT. Aplikacja dla macOS jest podpisana i notaryzowana; instalatory dla Windows nie są jeszcze podpisane.',
    'common.footerGithub': 'Kod źródłowy na GitHubie',
    'common.footerIssues': 'Zgłoś problem',
    'common.footerLicense': 'Licencja MIT',
    'common.footerImprint': 'Nota prawna i prywatność (krocon.de)',
    'common.footerPrivacy':
      '© Marc Kronberg. Ta strona nie ustawia plików cookie i niczego nie ładuje z innych serwerów.',
    'common.chatAria': 'Przykładowa rozmowa',
    'common.schemeDark': 'Ciemny',
    'common.schemeLight': 'Jasny',
    'common.or': 'lub',

    // Dynamic strings
    'dynamic.demoRowsOne': '{count} wiersz',
    'dynamic.demoRowsFew': '{count} wiersze',
    'dynamic.demoRowsMany': '{count} wierszy',
    'dynamic.demoRowsOther': '{count} wiersza',
    'dynamic.demoRowsOf': '{shown} z {total} wierszy',
    'dynamic.demoSelectHint':
      'Zaznacz komórki: pasek stanu je podsumuje',
    'dynamic.demoCount': 'Liczba {count}',
    'dynamic.demoStats':
      'Liczba {count} · Suma {sum} · Śr. {avg} · Min {min} · Maks {max}',

    // Shared scene snippets
    'scene.join': 'join',
    'scene.table': 'tabela',
    'scene.view': 'widok',
    'scene.twoConditions': '2 warunki · wartości związane',
    'scene.threeChanges': '3 zmiany',
    'scene.editSummary': '1 zmieniony · 1 nowy · 1 do usunięcia',
    'scene.previewSql': 'Podgląd SQL',
    'scene.writeCmdS': 'Zapisz ⌘S',
    'scene.write': 'Zapisz',
    'scene.planOp': 'operacja',
    'scene.planRows': 'wiersze',
    'scene.planOwnTime': 'czas własny',
    'scene.planHintFull':
      'Większość czasu pochłania „Seq Scan on orders”. Oszacowano 900 wierszy, zwrócono 48 112: statystyki mogą być nieaktualne.',
    'scene.planHintShort':
      'Oszacowano 900 wierszy, zwrócono 48 112: statystyki mogą być nieaktualne.',
    'scene.production': 'PRODUKCJA',
    'scene.asksBeforeWrite': 'pyta przed każdym zapisem',
    'scene.runOnLive': 'Uruchomić na shop-live?',
    'scene.writesInTx':
      'To polecenie zapisuje dane. Działa w transakcji: przed zatwierdzeniem zobaczysz liczbę zmienionych wierszy.',
    'scene.cancel': 'Anuluj',
    'scene.run': 'Uruchom',

    // index.html
    'index.heroEyebrow': 'klient SQL · macOS · Windows · Linux',
    'index.heroTitle': 'Pytaj. Czytaj. Zmieniaj. {{accent:Zatwierdzaj.}}',
    'index.heroLead':
      'Klient SQL dla osób, które nie odrywają rąk od klawiatury. {{b:PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, ClickHouse, DuckDB i SQLite}} w jednym oknie; wyniki zostają w backendzie Rust, a tabela pobiera tylko widoczne wiersze.',
    'index.heroNote': 'Darmowy i open source (MIT). Bez konta i bez telemetrii.',
    'index.demoAria':
      'Interaktywne demo Schema Commandera, symulowane w przeglądarce',
    'index.demoEditorAria': 'Polecenie',
    'index.demoRun': 'Uruchom {{kbd:⌘↵}}',
    'index.demoTop': 'Najlepsi klienci',
    'index.demoOpen': 'Niewysłane',
    'index.demoMonth': 'Przychód miesięczny',
    'index.demoFilterPlaceholder': 'Filtruj wynik … wpisz „se” lub „open”',
    'index.demoFilterAria': 'Filtruj wiersze wyniku demo',
    'index.demoEmpty': 'Żaden wiersz nie pasuje do filtra.',
    'index.demoHintTry':
      '{{b:Wypróbuj:}} wybierz zapytanie lub tabelę, kliknij nagłówek kolumny, aby posortować, przeciągnij po komórkach, wpisz filtr.',
    'index.demoHintSim':
      'Symulacja w przeglądarce. Prawdziwa aplikacja pyta prawdziwą bazę.',
    'index.marqueeAria': 'Co obsługuje',
    'index.marqueeSsh': 'Tunel SSH',
    'index.marqueeTls': 'TLS z własnym CA',
    'index.numbersEyebrow': 'co jest w środku',
    'index.numbersHeading':
      'Wiersze zostają w Rust. Okno pokazuje wycinek.',
    'index.numbersLead':
      'Wynik jest przechowywany w backendzie – w pamięci, a powyżej limitu na dysku. Sortowanie, filtrowanie, szukanie, sumowanie i porównywanie odbywają się tam, więc okno nigdy nie trzyma więcej, niż rysuje.',
    'index.stat1': 'rodzajów baz, wobec których testowane są sterowniki',
    'index.stat2': 'akcji, każda z własnym konfigurowalnym skrótem',
    'index.stat3': 'motywów kolorystycznych, wszystkie WCAG AA, plus własne',
    'index.stat4': 'razy pytanie „zapisać?”: każdy tekst jest chroniony',
    'index.numbersNote':
      'Przetestowano z PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, ClickHouse, DuckDB, SQLite, CockroachDB, TimescaleDB i YugabyteDB, Trino, libSQL i Firebird; łączy się także z BigQuery, Snowflake, Db2 i Cloudflare D1. {{a:databases.html|Co się różni i co nie zostało jeszcze sprawdzone}}',
    'index.tourEyebrow': 'od pytania do odpowiedzi, w sześciu krokach',
    'index.tourHeading':
      'Od „gdzie jest to zamówienie?” do wiersza – i prosto do poprawki.',
    'index.step1DataTitle': 'query.sql · podpowiedzi',
    'index.step1Eyebrow': 'podpowiedzi',
    'index.step1Title': 'Zna Twój schemat. Nawet złączenie.',
    'index.step1P1':
      'Tabele po {{code:FROM}}, kolumny aliasu po {{code:o.}}, a po {{code:JOIN}} cały warunek pobrany z klucza obcego.',
    'index.step1P2':
      'Błąd jest podkreślony dokładnie tam, gdzie wskazuje baza, wraz z kodem, szczegółami i podpowiedzią obok.',
    'index.step2Eyebrow': 'tabele jak tabele',
    'index.step2Title': 'Filtruj, sortuj, idź za kluczem.',
    'index.step2P1':
      'Otwórz tabelę i filtruj warunkami; wartości są zawsze wiązane jako parametry, nigdy wklejane w SQL. Sortowanie odbywa się na serwerze.',
    'index.step2P2':
      '{{kbd:F4}} na {{code:customer_id = 3}} pokazuje tego klienta, a {{kbd:Alt+F7}} wyświetla wszystkie tabele wskazujące na ten wiersz wraz z liczbą powiązań.',
    'index.step3DataTitle': 'products · 3 zmiany',
    'index.step3Eyebrow': 'edycja danych',
    'index.step3Title': 'Zmieniaj komórki. Podczas pisania nic nie jest wysyłane.',
    'index.step3P1':
      'Zmiany są zbierane i wyróżniane kolorem: zmienione, nowe, do usunięcia. Obejrzyj je jako SQL, cofnij, a potem zapisz razem w jednej transakcji: wszystkie wiersze albo żaden.',
    'index.step3P2':
      'Wiersz zmieniony w międzyczasie przez kogoś innego zostaje zgłoszony, nie nadpisany.',
    'index.step4DataTitle': 'query.sql · plan',
    'index.step4Eyebrow': 'plan wykonania',
    'index.step4Title': 'Zobacz, dokąd ucieka czas.',
    'index.step4P1':
      'Plan każdej bazy w jednej tabeli drzewiastej: wiersze szacowane i rzeczywiste, czas własny i całkowity. Kosztowna operacja i błędne szacowanie od razu rzucają się w oczy z opisową wskazówką.',
    'index.step4P2':
      '„Z wykonaniem” uruchamia polecenie w transakcji, która zostaje wycofana.',
    'index.step5DataTitle': 'shop · diagram ER',
    'index.step5Eyebrow': 'diagram ER',
    'index.step5Title': 'Schemat jako obraz.',
    'index.step5P1':
      'Cały schemat albo jedna tabela z sąsiadami. Układa się sam, tabele można przesuwać, a ta sama treść dostępna jest także jako listy.',
    'index.step5P2': 'Eksport do SVG, Mermaid lub DBML.',
    'index.step6DataTitle': 'shop-live · produkcja',
    'index.step6Eyebrow': 'ochrona',
    'index.step6Title': 'Produkcja daje o sobie znać. I pyta.',
    'index.step6P1':
      'Każde połączenie ma poziom: swobodny, pytaj przed zapisem lub tylko do odczytu. Backend klasyfikuje każde polecenie, a okno jedynie wyświetla pytanie.',
    'index.step6P2':
      'Transakcje pokazują rzeczywisty stan z serwera; zamknięcie karty z otwartą transakcją wymaga potwierdzenia.',
    'index.step6More': 'Każda funkcja w szczegółach',
    'index.moreEyebrow': 'reszta skrzynki z narzędziami',
    'index.moreHeading': 'Szczegóły, których brakuje wszędzie indziej.',
    'index.bento1Title': 'Parametry',
    'index.bento1Desc':
      '{{code::name}}, {{code:${name}}}, {{code:?}} lub {{code:$1}}: aplikacja pyta o wartości przy uruchomieniu, pamięta je dla karty i przekazuje sterownikowi. Wartość nigdy nie trafia do tekstu SQL, historii ani logów.',
    'index.bento2Title': 'Statystyki zaznaczenia',
    'index.bento2Desc':
      'Zaznacz komórki, a pasek stanu je podsumuje. Dokładnie: suma {{code:NUMERIC(38,10)}} zgadza się co do ostatniej cyfry.',
    'index.bento3Title': 'Przejdź do czegokolwiek',
    'index.bento3Desc':
      'Kilka liter znajduje tabelę, widok, procedurę, kolumnę, kartę lub połączenie we wszystkich schematach. Po początkach słów, nawet z literówkami.',
    'index.bento4Title': 'Kopiuj jako, eksport',
    'index.bento4Desc':
      'Zaznaczenie jako TSV, CSV, JSON, Markdown, HTML, {{code:INSERT}}, {{code:IN (…)}} lub {{code:WHERE}}. Cały wynik do pliku, także Excel i gzip, jako zadanie z możliwością przerwania.',
    'index.bento5Title': 'Panel wartości',
    'index.bento5Desc':
      'Pełna wartość komórki obok tabeli: długi tekst, sformatowany JSON i XML, dane binarne jako hex lub obraz. 50 MB w jednej komórce nadal działa sprawnie.',
    'index.bento6Glyph': '≠ wynik 1 · wynik 2',
    'index.bento6Title': 'Porównaj dwa wyniki',
    'index.bento6Desc':
      'Po kolumnach klucza lub po pozycji, z tolerancjami. Uruchom zapytanie ponownie i zobacz, co się zmieniło. Liczone w Rust, nawet dla milionów wierszy.',
    'index.bento7Title': 'Zapisane zapytania i fragmenty',
    'index.bento7Desc':
      'Zwykłe pliki {{code:.sql}} w wybranym folderze, z nazwą i tagami w komentarzu nagłówkowym: łatwo dzielić je przez Git. {{code:sel}} + {{kbd:Tab}} rozwija się w zapytanie z polami.',
    'index.bento8Title': 'Import pliku',
    'index.bento8Desc':
      'Podgląd, mapowanie po nazwach, propozycja {{code:CREATE TABLE}}. Zapis z wiązanymi parametrami: wszystko albo nic lub partiami.',
    'index.bento9Title': 'Kopiowanie między serwerami',
    'index.bento9Desc':
      'Tabele z jednego połączenia do drugiego, także między różnymi bazami. Typy są mapowane, a każda możliwa utrata jest nazwana przed startem.',
    'index.bento10Title': 'Wykresy',
    'index.bento10Desc':
      'Linie, słupki i wykresy punktowe z wyniku. Milion punktów jest redukowany w Rust bez utraty żadnego piku.',
    'index.dbEyebrow': 'siedem sterowników, jedenaście baz',
    'index.dbHeading': 'Twoje bazy danych. Także za tunelem.',
    'index.dbLead':
      'Profile w folderach z kolorowymi etykietami, hasła wyłącznie w pęku kluczy systemu. Połączenie powstaje z adresu URL lub z tego, co znają już DBeaver, DataGrip, {{code:.pgpass}} czy {{code:.my.cnf}}.',
    'index.flowAria':
      'PostgreSQL, MySQL i MariaDB, SQL Server i Oracle oraz ClickHouse łączą się ze Schema Commanderem bezpośrednio lub przez tunel SSH; pliki SQLite i DuckDB otwierane są bezpośrednio',
    'index.flowPgSub': 'i trzech krewnych',
    'index.flowMysqlSub': 'jeden sterownik, oba warianty',
    'index.flowMssqlSub': 'wsady GO · bloki PL/SQL',
    'index.flowChSub': 'przez HTTP · do odczytu',
    'index.flowSqliteSub': 'pliki · Parquet, CSV, JSON',
    'index.flowTunnel': 'TLS · Tunel SSH',
    'index.flowTunnelSub': 'klucz hosta sprawdzany',
    'index.flowListPg':
      'i wszystko, co mówi jego protokołem: CockroachDB, TimescaleDB, YugabyteDB',
    'index.flowListMssql':
      'wsady GO, bloki PL/SQL; Oracle bez Instant Clienta',
    'index.flowListCh': 'przez HTTP, do odczytu i analizy',
    'index.flowListFb': 'sterowniki w czystym Rust, bez instalacji klienta',
    'index.flowListSqlite':
      'pliki na dysku; DuckDB czyta też Parquet, CSV i JSON',
    'index.flowListTunnel':
      'własne CA, certyfikat klienta, weryfikacja klucza hosta',
    'index.dbMore': 'Łączenie, tunele i różnice między bazami',
    'index.aiEyebrow': 'odczyt dla asystenta',
    'index.aiHeading': 'Pozwól AI pytać. Ty decydujesz, co się uruchomi.',
    'index.aiLead':
      'Przez Model Context Protocol asystent na tym samym komputerze czyta strukturę, uruchamia zapytania tylko do odczytu w ramach limitów i proponuje polecenia. Wszystko, co zapisuje, czeka na Twoje kliknięcie na czytelnym SQL.',
    'index.aiNote':
      'Domyślnie wyłączone. Brak otwartego portu, gdy jest wyłączone. Każde połączenie ma własny poziom.',
    'index.aiMore': 'Osiem narzędzi, cztery poziomy, model bezpieczeństwa',
    'index.chatMsg1': 'Którzy klienci nie zamawiali od marca?',
    'index.chatTool1': 'shop · public: 4 tabele',
    'index.chatTool3': 'tylko do odczytu · 3 wiersze',
    'index.chatTool4': 'polecenie w nowej karcie',
    'index.chatMsg2':
      'Trzech klientów: Dana Kowalski, Emre Yilmaz i Hana Novak. Ich ostatnie zamówienia pochodzą z lutego. Zapytanie czeka w nowej karcie, jeśli chcesz je zmienić.',
    'index.schemesEyebrow': 'motyw = …',
    'index.schemesHeading': 'Siedemnaście motywów kolorów. Wszystkie WCAG AA.',
    'index.schemesLead':
      'Od One Dark przez Solarized Light aż po C64. Edytor i tabela podążają za każdym motywem, tryb „zgodnie z systemem” wybiera Twój jasny i ciemny, a edytor na żywo pozwala tworzyć własne.',
    'index.schemesAria': 'Motyw kolorów',
    'index.schemeComment': '-- przychód według kraju w tym roku',
    'index.schemeRows': '6 wierszy',
    'index.schemeStats': 'Liczba 2 · Suma 22 347,25 · Śr. 11 173,63',
    'index.schemesNote':
      'Powyższe kolory to prawdziwe tokeny każdego motywu, nie zrzuty ekranu.',
    'index.platformsEyebrow': 'jedna aplikacja, trzy systemy',
    'index.platformsHeading': 'macOS, Windows i Linux.',
    'index.platformsLead':
      'Zbudowany w Tauri, Rust i Angularze. Edytor to editlicious, tabele to GuiExpert Table. Sześć języków (angielski, niemiecki, francuski, hiszpański, polski i rosyjski), wykrywanych z systemu lub przełączanych na żywo.',
    'index.osMac':
      'Apple Silicon i Intel w jednej uniwersalnej aplikacji z natywnym paskiem menu.',
    'index.osWin':
      'Pasek menu rysowany przez okno, z tymi samymi akcjami i skrótami.',
    'index.osWinPkg': 'instalator · .msi',
    'index.osLinux': 'Dla środowisk z WebKitGTK.',
    'index.page1Desc': 'Wszystko, co robi klient, rozdział po rozdziale.',
    'index.page2Desc': 'Połączenia, tunele, ochrona, różnice.',
    'index.page3Desc': 'MCP: co asystent może zrobić, a czego nie.',
    'index.page4Desc': 'Wszystkie skróty dla każdego systemu oraz pytania.',
    'index.ctaReadSource': 'Przeczytaj kod źródłowy',

    // features.html
    'features.heroTitle': 'Wszystko, co robi.',
    'features.heroLead':
      'Sześć rozdziałów: napisz polecenie, odczytaj wynik, zmień dane, zrozum schemat, obsługuj serwer i dostosuj aplikację.',
    'features.subnavAria': 'Rozdziały',
    'features.ch1': '1 · Pisanie',
    'features.ch2': '2 · Odczyt',
    'features.ch3': '3 · Zmiana',
    'features.ch4': '4 · Zrozumienie',
    'features.ch5': '5 · Obsługa',
    'features.ch6': '6 · Aplikacja',
    'features.writeEyebrow': 'rozdział 1 · pisanie',
    'features.writeHeading': 'Edytor, który zna bazę danych.',
    'features.writeLead':
      'Karty, które nigdy nie pytają o zapis, podpowiedzi z katalogu oraz uruchamianie zaznaczenia, polecenia pod kursorem lub całego skryptu.',
    'features.runTitle': 'Uruchamianie',
    'features.runTagline': 'Zaznaczenie, polecenie albo cały skrypt.',
    'features.runP1':
      'Skrypt dzielony jest według zasad danej bazy: cytowanie dolarowe w PostgreSQL, {{code:DELIMITER}} w MySQL, {{code:GO}} w SQL Server, bloki PL/SQL w Oracle. Każde polecenie dostaje własną kartę wyniku z tytułem i liczbą wierszy, a komunikaty mają czasy wykonania.',
    'features.runP2':
      'Anulowanie zatrzymuje polecenie na serwerze bez zrywania sesji. Limit czasu jest opcjonalny.',
    'features.runKeys':
      '{{kbd:Cmd/Ctrl+Enter}} polecenie · {{kbd:Cmd/Ctrl+Shift+Enter}} skrypt · {{kbd:Cmd/Ctrl+.}} anuluj',
    'features.runPill2': '2 · status · 3 wiersze',
    'features.runPill3': '3 · trwa …',
    'features.compTitle': 'Podpowiedzi',
    'features.compTagline': 'Tabele, kolumny aliasu i warunek złączenia.',
    'features.compP1':
      'Po {{code:FROM}} podpowiadane są tabele i widoki, po {{code:o.}} kolumny obiektu pod aliasem {{code:o}}, a po {{code:JOIN}} cały warunek z klucza obcego. Słowa kluczowe i typy pasują do bazy aktywnej karty.',
    'features.compP2':
      '„Przejdź do czegokolwiek” znajduje tabelę, widok, procedurę, kolumnę, kartę lub połączenie we wszystkich schematach po kilku literach.',
    'features.compKeys':
      '{{kbd:Ctrl+Space}} podpowiedz · {{kbd:Cmd/Ctrl+P}} przejdź do czegokolwiek',
    'features.errTitle': 'Błędy dokładnie tam, gdzie powstały',
    'features.errTagline': 'Podkreślone w edytorze, wyjaśnione obok.',
    'features.errP1':
      'Miejsce wskazane przez bazę zostaje zaznaczone, a kursor przeskakuje prosto tam. Kod, szczegóły i podpowiedź serwera są rozdzielone zamiast jednej długiej linii.',
    'features.errHint':
      '{{b:column "contry" does not exist}} · Wskazówka: być może chodziło o „customers.country”. · wiersz 1, kolumna 14',
    'features.fmtTitle': 'Formatowanie SQL',
    'features.fmtTagline':
      'Zmieniają się tylko odstępy i wielkość słów kluczowych. Z kontrolą.',
    'features.fmtP1':
      'Zaznaczenie, polecenie lub skrypt jako jeden krok cofania. Wielkość słów kluczowych, wcięcia, szerokość wiersza, przecinki oraz {{code:AND}}/{{code:OR}} mają podgląd na żywo.',
    'features.fmtP2':
      'Łańcuchy znaków, komentarze i cytowane nazwy nigdy nie są ruszane: formater porównuje tokeny wyniku z Twoim tekstem i nie wprowadza zmian, jeśli się różnią.',
    'features.fmtKeys':
      '{{kbd:Cmd/Ctrl+Shift+F}} formatuj · {{kbd:Cmd/Ctrl+/}} komentarz',
    'features.fmtWin': 'przed · po',
    'features.mParamTitle': 'Parametry',
    'features.mParamDesc':
      'Pytane przy uruchomieniu, pamiętane na karcie, wiązane przez sterownik. Ponowne uruchomienie z tymi samymi wartościami: {{kbd:Cmd/Ctrl+Alt+Enter}}.',
    'features.mTabsGlyph': 'karty',
    'features.mTabsTitle': 'Karty, które pamiętają swój tekst',
    'features.mTabsDesc':
      'Każda karta ma własne połączenie i sesję. Tekst zapisuje się w tle w trakcie pisania i wraca po restarcie lub awarii.',
    'features.mSavedTitle': 'Zapisane zapytania',
    'features.mSavedDesc':
      'Zwykłe pliki w wybranym folderze, z nazwą, opisem i tagami w komentarzu nagłówkowym. Widok w panelu bocznym z wyszukiwaniem i podglądem.',
    'features.mSnipTitle': 'Fragmenty (snippets)',
    'features.mSnipDesc':
      'Krótkie słowo i {{kbd:Tab}} rozwijają się w zapytanie z polami do przeskakiwania Tabem. Zestaw dla każdej bazy plus własne.',
    'features.mHistGlyph': 'historia',
    'features.mHistTitle': 'Historia',
    'features.mHistDesc':
      'Każde polecenie z połączeniem, czasem i wynikiem, przeszukiwalne. Można ją wyłączyć i trwale usunąć.',
    'features.mSplitGlyph': 'podział',
    'features.mSplitTitle': 'Dwie grupy kart',
    'features.mSplitDesc':
      'Obok siebie lub jedna nad drugą, wynik pod lub obok edytora, ukryty albo zmaksymalizowany, plus tryb zen.',
    'features.readEyebrow': 'rozdział 2 · odczyt',
    'features.readHeading': 'Wynik to więcej niż tabela.',
    'features.readLead':
      'Zostaje w backendzie. Okno pobiera tylko widoczny fragment i gotowe odpowiedzi: posortowane, przefiltrowane, wyszukane, podsumowane.',
    'features.cellsTitle': 'Komórki takie, jakie są',
    'features.cellsTagline':
      'NULL to nie pusty napis i wygląda inaczej.',
    'features.cellsP1':
      'NULL, pusty tekst, liczby, wartości logiczne i dane binarne mają własny wygląd; typ widnieje w nagłówku kolumny. Znaki sterujące są widoczne, a długie wartości skracane tylko na ekranie.',
    'features.cellsP2':
      'Przypinaj kolumny po lewej, ukrywaj, przestawiaj i dopasowuj szerokość. Lista kolumn znajduje jedną z 500 po nazwie. Układ jest pamiętany dla każdej tabeli.',
    'features.cellsKeys':
      '{{kbd:Cmd/Ctrl+K}} {{kbd:Cmd/Ctrl+C}} lista kolumn',
    'features.cellsWin': 'wynik 1 · 5 wierszy',
    'features.cellsEmpty': '(pusty)',
    'features.sortTitle': 'Sortowanie, filtrowanie, szukanie',
    'features.sortTagline': 'Bez ponownego uruchamiania zapytania.',
    'features.sortP1':
      'Tabela otwiera się jako widok tabeli: warunki na kolumnach i {{code:ORDER BY}} wykonują się na serwerze z wiązanymi parametrami. Każdy inny wynik jest filtrowany i sortowany na miejscu w magazynie backendu.',
    'features.sortP2':
      'Szukaj w wyniku tekstu, całego słowa lub wyrażenia regularnego, we wszystkich kolumnach lub jednej. Pierwsze trafienia pojawiają się natychmiast, {{kbd:F3}} przechodzi dalej.',
    'features.sortKeys':
      '{{kbd:Cmd/Ctrl+F}} w tabeli · {{kbd:Cmd/Ctrl+G}} idź do wiersza · {{kbd:Alt+↓}} następna inna wartość',
    'features.sortFind': 'Szukaj',
    'features.sortHits': '3 z 12 trafień · kolumna id',
    'features.figTitle': 'Statystyki zaznaczenia',
    'features.figTagline': 'Liczba, suma, średnia, minimum, maksimum. Dokładnie.',
    'features.figP1':
      'Zaznacz komórki, a pasek stanu poda statystyki policzone dziesiętnie w backendzie: suma {{code:NUMERIC(38,10)}} zgadza się co do ostatniej cyfry. Dla dat pokazuje zakres, dla tekstu długości. Kliknięcie kopiuje wartość.',
    'features.figP2':
      '„Podsumuj kolumnę” dodaje dziesięć najczęstszych wartości.',
    'features.figKeys':
      '{{kbd:Cmd/Ctrl+K}} {{kbd:Cmd/Ctrl+A}} podsumuj kolumnę',
    'features.figRows': '4 wiersze',
    'features.figStats':
      'Liczba 3 · Suma 5 571,55 · Śr. 1 857,18 · Min 1 650,00 · Maks 2 117,45',
    'features.mValTitle': 'Panel wartości',
    'features.mValDesc':
      'Pełna wartość komórki pod kursorem: długi tekst, sformatowany JSON i XML bez zmiany ani jednej cyfry, dane binarne jako hex lub obraz, znaczniki czasu w UTC.',
    'features.mRowGlyph': 'wiersz',
    'features.mRowTitle': 'Wiersz jako formularz',
    'features.mRowDesc':
      'Każda kolumna jako linia obok tabeli, filtrowana po nazwie kolumny. Zaznaczone wiersze stoją obok siebie z wyróżnieniem różnic.',
    'features.mPinGlyph': 'przypnij',
    'features.mPinTitle': 'Przypięte karty wyników',
    'features.mPinDesc':
      'Przypnij wynik, aby przetrwał kolejne uruchomienie, przenieś go do osobnej karty i porównaj dwa wyniki po kluczu lub pozycji.',
    'features.mChartTitle': 'Wykres',
    'features.mChartDesc':
      'Linie w czasie, słupki, wykresy punktowe proponowane na podstawie typów kolumn. Przybliżanie, podpowiedź, legenda, eksport SVG.',
    'features.mCopyTitle': 'Kopiuj jako',
    'features.mCopyDesc':
      'TSV, CSV, JSON, Markdown, HTML, {{code:INSERT}}, {{code:IN (…)}}, {{code:WHERE}}. Generowane w backendzie z literałami danej bazy.',
    'features.mExpTitle': 'Eksport',
    'features.mExpDesc':
      'CSV, TSV, JSON, NDJSON, {{code:INSERT}}, Markdown, HTML, Excel, opcjonalnie gzip. Zadanie z postępem, które można zatrzymać.',
    'features.changeEyebrow': 'rozdział 3 · zmiana',
    'features.changeHeading': 'Zobacz polecenie, zanim ruszy.',
    'features.changeLead':
      'Wszystko, co zapisuje, jest najpierw zbierane, pokazywane jako SQL i zapisywane w jednej transakcji. Okno nigdy nie wysyła własnego SQL: buduje je backend z wiązanymi wartościami.',
    'features.editTitle': 'Edycja danych',
    'features.editTagline': 'Komórki, wiersze, bloki z arkusza kalkulacyjnego.',
    'features.editP1':
      'Edytuj komórki klawiszem {{kbd:F2}} lub dwuklikiem, z NULL i wartością domyślną pod ręką. Dodaj wiersz, duplikuj wiersze, oznacz do usunięcia, wklej blok komórek, wypełnij w dół.',
    'features.editP2':
      'Wszystko zapisuje się razem: najpierw usunięcia, potem zmiany, potem wstawienia. Każde polecenie musi zmienić dokładnie jeden wiersz, inaczej całość się wycofuje. Wiersz zmieniony w międzyczasie przez kogoś innego zostaje zgłoszony.',
    'features.editKeys':
      '{{kbd:Cmd/Ctrl+S}} zapisz · {{kbd:Cmd/Ctrl+Shift+I}} nowy wiersz · {{kbd:Cmd/Ctrl+D}} wypełnij w dół',
    'features.editWin': 'products · 3 zmiany',
    'features.structTitle': 'Edycja struktury',
    'features.structTagline': 'Kolumny, indeksy, klucze i ograniczenia w formularzu.',
    'features.structP1':
      'Polecenia są pokazane przed wykonaniem, z oznaczeniem kroków grożących utratą danych. Tam, gdzie baza na to pozwala, wykonują się w jednej transakcji.',
    'features.structP2':
      'Nowa tabela, duplikowanie, czyszczenie, usuwanie. Definicja widoku lub procedury otwiera się jako polecenie zastępujące ją.',
    'features.structWin': 'products · struktura',
    'features.structWarn2': 'może przyciąć wartości dłuższe niż 40 znaków',
    'features.structWarn3': 'usuwa kolumnę wraz z jej danymi',
    'features.mImpTitle': 'Import pliku',
    'features.mImpDesc':
      'Czytany strumieniowo w każdym popularnym kodowaniu. Podgląd, mapowanie po nazwach, propozycja {{code:CREATE TABLE}}; wszystko albo nic lub partiami z plikiem błędów.',
    'features.mTransferTitle': 'Kopiowanie tabel',
    'features.mTransferDesc':
      'Z jednego połączenia do drugiego, także między bazami, strumieniowo. Typy są mapowane, straty nazywane, a tabele idą w kolejności kluczy obcych.',
    'features.mTestTitle': 'Dane testowe',
    'features.mTestDesc':
      'Generator na kolumnę, proponowany na podstawie typu, klucza i nazwy. To samo ziarno daje te same wiersze; unikalność i klucze obce są zachowane.',
    'features.mTxTitle': 'Transakcje',
    'features.mTxDesc':
      'Osobna sesja na kartę, auto-commit lub tryb ręczny. Stan pochodzi z serwera, nigdy z domysłów, a zamknięcie karty z otwartą transakcją pyta o decyzję.',
    'features.underEyebrow': 'rozdział 4 · zrozumienie',
    'features.underHeading': 'Co jest w środku i jak się ze sobą łączy.',
    'features.underLead':
      'Drzewo schematu, szczegóły każdego obiektu, relacje do przechodzenia, diagram, porównanie i plan polecenia.',
    'features.fkTitle': 'Podążanie za kluczami obcymi',
    'features.fkTagline':
      'Od zamówienia do jego klienta i z powrotem do wszystkich jego zamówień.',
    'features.fkP1':
      '{{kbd:F4}} otwiera wskazany wiersz: w tej karcie, w nowej lub jako szybki podgląd. {{kbd:Alt+F7}} listuje tabele wskazujące na wiersz wraz z liczbą dopasowań. Wiele zaznaczonych wierszy naraz, klucze złożone, historia wstecz i dalej.',
    'features.fkP2':
      'Tam, gdzie baza nie definiuje relacji, możesz dodać własną.',
    'features.fkKeys':
      '{{kbd:F4}} przejdź · {{kbd:Shift+F4}} podgląd · {{kbd:Alt+←/→}} wstecz, dalej',
    'features.fkRefBy': 'Wskazywany przez',
    'features.planTitle': 'Plan wykonania',
    'features.planTagline': 'Jedna tabela drzewiasta dla każdej bazy.',
    'features.planP1':
      'Niezależnie od tego, co zwraca baza (JSON, XML, drzewo tekstowe), trafia do jednego modelu: wiersze szacowane i rzeczywiste, czas własny i całkowity, koszt. Wskazówki nazywają to, co się wyróżnia.',
    'features.planP2':
      '„Z wykonaniem” faktycznie uruchamia polecenie: w transakcji, która jest wycofywana, i po zgodzie ochrony połączenia.',
    'features.planKeys': '{{kbd:Cmd/Ctrl+K}} {{kbd:Cmd/Ctrl+X}} plan',
    'features.cmpTitle': 'Porównywanie dwóch schematów',
    'features.cmpTagline': 'Co jest tylko tu, tylko tam albo się różni.',
    'features.cmpP1':
      'Dwa schematy albo schemat i zapisana migawka. Obie definicje stoją obok siebie, a w karcie otwiera się propozycja skryptu migracji.',
    'features.cmpP2':
      'Aplikacja nigdy sama nie uruchamia tego skryptu. Każdy krok grożący utratą danych jest zakomentowany i oznaczony.',
    'features.cmpWin': 'staging → produkcja',
    'features.cmpDanger': '-- UWAGA: usuwa kolumnę i jej dane',
    'features.cmpBar': '6 różnic w 4 tabelach',
    'features.mTreeGlyph': 'drzewo',
    'features.mTreeTitle': 'Drzewo schematu',
    'features.mTreeDesc':
      'Schematy, tabele, widoki i procedury aktywnego połączenia z filtrem i akcjami na każdym węźle. Nazwy cytowane zgodnie z dialektem bazy.',
    'features.mDdlTitle': 'Szczegóły obiektu',
    'features.mDdlDesc':
      'Kolumny, indeksy, ograniczenia, relacje, uprawnienia, statystyki oraz DDL do czytania, kopiowania lub otwarcia w karcie.',
    'features.mErTitle': 'Diagram ER',
    'features.mErDesc':
      'Schemat lub tabela z sąsiadami, układane automatycznie. Eksport do SVG, Mermaid lub DBML.',
    'features.mSearchTitle': 'Szukanie na serwerze',
    'features.mSearchDesc':
      'Gdzie występuje dany tekst? W wierszach wszystkich tabel z limitami oraz w definicjach widoków, procedur, wyzwalaczy, checków i wartości domyślnych.',
    'features.opEyebrow': 'rozdział 5 · obsługa',
    'features.opHeading': 'Serwer, nie tylko jego tabele.',
    'features.opLead':
      'Kto jest połączony, kto co może zrobić, i kopia zanim cokolwiek zmienisz.',
    'features.monTitle': 'Monitor serwera',
    'features.monTagline': 'Sesje, bieżące polecenia, kto kogo blokuje.',
    'features.monP1':
      'Odświeża się cyklicznie. Anuluj polecenie lub zakończ sesję po potwierdzeniu. Polecenia innych osób są wyłącznie wyświetlane: nigdy nie trafiają do historii ani logu.',
    'features.monWin': 'shop-live · monitor',
    'features.monSec': 'sekundy',
    'features.monBlocked': 'blokowane przez',
    'features.monSessions': '4 sesje',
    'features.monState': '1 aktywna · 2 oczekujące',
    'features.monCancel': 'Anuluj polecenie …',
    'features.rightsTitle': 'Użytkownicy i uprawnienia',
    'features.rightsTagline': 'Co kto może zrobić i przez jaką rolę.',
    'features.rightsP1':
      'Użytkownicy, role i członkostwa, macierz tabele × uprawnienia. Zmiany są zbierane i pokazywane jako polecenia z oznaczeniem ryzykownych operacji, a wykonywane dopiero po pytaniu.',
    'features.rightsP2':
      'Hasło nigdy nie jest widoczne: ani w podglądzie, ani w historii, ani w logu. PostgreSQL dostaje weryfikator SCRAM zamiast samego hasła.',
    'features.rightsWin': 'shop · uprawnienia „report”',
    'features.rightsTable': 'tabela',
    'features.rightsVia': '✓ przez readers',
    'features.rightsNew': '✓ nowe',
    'features.mBackupTitle': 'Kopia zapasowa i odtwarzanie',
    'features.mBackupDesc':
      'Narzędziami samej bazy, wykrytymi lokalnie i uruchamianymi bez powłoki; hasło nigdy nie jest argumentem. Plik SQLite jest kopiowany; prosty eksport SQL działa bez narzędzi.',
    'features.mProtGlyph': 'swobodny · pytaj · tylko odczyt',
    'features.mProtTitle': 'Ochrona',
    'features.mProtDesc':
      'Poziom dla każdego połączenia. Polecenia są klasyfikowane w backendzie jako odczyt, zapis, DDL lub niebezpieczne – i tam też powstaje potwierdzenie.',
    'features.mAiTitle': 'Sterowanie AI',
    'features.mAiDesc':
      'Domyślnie wyłączone. Asystent czyta strukturę, uruchamia zapytania w trybie odczytu i proponuje resztę. {{a:ai.html|Jak to działa}}',
    'features.appEyebrow': 'rozdział 6 · aplikacja',
    'features.appHeading': 'Ułóż ją po swojemu.',
    'features.appLead':
      'Skróty, kolory, język i układ to ustawienia, które przetrwają każdy restart.',
    'features.mPalTitle': 'Paleta poleceń',
    'features.mPalDesc':
      'Każda funkcja to akcja z nazwą. Paleta ją znajduje, a menu pokazuje ją z aktualnym skrótem.',
    'features.mKeysTitle': 'Twoje skróty',
    'features.mKeysDesc':
      'Mapa skrótów dla każdego systemu oraz edytor własnych klawiszy z akordami. {{a:keyboard.html|Domyślne skróty}}',
    'features.mSchemesGlyph': '17 + własne',
    'features.mSchemesTitle': 'Motywy kolorów',
    'features.mSchemesDesc':
      'Stały lub zgodny z systemem. Edytor na żywo dla każdego koloru z podpowiedziami kontrastu, importem i eksportem.',
    'features.mLangTitle': 'Sześć języków',
    'features.mLangDesc':
      'Angielski, niemiecki, francuski, hiszpański, polski i rosyjski — wykrywane z systemu lub przełączane w trakcie pracy.',
    'features.mSettingsTitle': 'Ustawienia',
    'features.mSettingsDesc':
      'Jedno okno z wyszukiwaniem, resetem poszczególnych wartości, eksportem i importem.',
    'features.mMenuGlyph': 'menu',
    'features.mMenuTitle': 'Menu',
    'features.mMenuDesc':
      'Natywny pasek menu w macOS, rysowany w oknie w pozostałych systemach oraz menu kontekstowe. Wszystkie z tych samych akcji.',

    // databases.html
    'db.heroEyebrow': 'do …',
    'db.heroTitle': 'Twoje bazy danych, dokładnie takie, jakie są.',
    'db.heroLead':
      'Serwery osiągalne własnym protokołem lub przez HTTP, dwie bazy mieszkające w pliku i trzech krewnych PostgreSQL rozpoznawanych samoczynnie. Każdy dialekt zachowuje swoje zasady: cytowanie, separatory skryptów, plany, transakcje.',
    'db.kindsEyebrow': 'dziewiętnaście rodzajów baz',
    'db.kindsHeading': 'Jakie dialekty zna.',
    'db.pgDesc':
      'Cytowanie dolarowe w skryptach, {{code:EXPLAIN}} jako JSON, sesje tylko do odczytu po stronie serwera, role ze SCRAM.',
    'db.mysqlDesc':
      '{{code:DELIMITER}} w skryptach, grawisy dla nazw, użytkownicy z hostami. Jeden sterownik dla MySQL i MariaDB.',
    'db.mariaDesc':
      'Rozpoznawana po odpowiedzi serwera. Jej własne narzędzia ({{code:mariadb-dump}}, {{code:mariadb}}) też są wykrywane.',
    'db.mssqlDesc':
      '{{code:GO}} dzieli wsady, nazwy w nawiasach kwadratowych, plany jako XML, loginy i użytkownicy.',
    'db.mssqlTag': 'prosty eksport SQL',
    'db.sqliteDesc':
      'Plik na dysku. Oraz baza demo w pamięci, dostępna od pierwszego uruchomienia, żeby wypróbować wszystko bez serwera.',
    'db.sqliteTag': 'kopia pliku',
    'db.pgRelDesc':
      'Mówią protokołem PostgreSQL. Aplikacja rozpoznaje, kto odpowiada, i dostosowuje anulowanie, stan transakcji i katalog.',
    'db.pgRelTag': 'połącz jako PostgreSQL',
    'db.oracleDesc':
      'Sterownik w czystym Rust: bez instalacji Instant Clienta. Bloki PL/SQL kończą się linią z {{code:/}}, daty są wiązane jako daty. Uruchamianie, przeglądanie, szczegóły z DDL, edycja wierszy, szukanie.',
    'db.notYetTag': 'plany, monitor, uprawnienia: jeszcze brak',
    'db.chDesc':
      'Przez interfejs HTTP, do odczytu i analizy: uruchamianie, anulowanie, przeglądanie, filtrowanie, szukanie. Brak transakcji i unikalnych kluczy, więc bez edycji wierszy w tabeli.',
    'db.readAnalyseTag': 'odczyt i analiza',
    'db.duckDesc':
      'Wbudowany. Plik lub {{code::memory:}}, a {{code:SELECT * FROM \'sales.parquet\'}} działa od ręki. Nic nie jest dociągane: rozszerzenia nigdy nie ładują się same.',
    'db.trinoDesc':
      'Przez HTTP, jeden profil na katalog: uruchamianie, anulowanie, przeglądanie, filtrowanie, szukanie. Sterownik utrzymuje sesję tylko do odczytu; wartości stają się zweryfikowanymi literałami, bo protokół nie wiąże parametrów.',
    'db.libsqlDesc':
      'Dialekt SQLite za serwerem: wszystko, co działa dla pliku SQLite, poza kopią pliku jako backupem. Otwartą transakcję podtrzymuje heartbeat.',
    'db.libsqlTag': 'token przez TLS',
    'db.d1Desc':
      'Przez REST API Cloudflare z tokenem API: uruchamianie i odczyt w dialekcie SQLite. Jedno żądanie na polecenie, więc brak transakcji i edycji wierszy.',
    'db.d1Tag': 'jeszcze nietestowany z Cloudflare',
    'db.fbDesc':
      'Sterownik w czystym Rust. Uruchamianie, anulowanie, przeglądanie, szczegóły, edycja wierszy, szukanie; wartości {{code:NUMERIC}} zachowują każdą cyfrę, {{code:SET TERM}} dzieli skrypty.',
    'db.bqDesc':
      'Przez REST API Google z plikiem klucza konta serwisowego: uruchamianie, anulowanie, przeglądanie zbiorów danych, filtrowanie, szukanie. Uwaga na koszty: widok tabeli czyta tabelę.',
    'db.bqTag': 'sprawdzony tylko z emulatorem',
    'db.sfDesc':
      'Przez SQL API z tokenem dostępu lub parą kluczy: uruchamianie, anulowanie, przeglądanie, filtrowanie, szukanie z domyślnym warehouse’em i rolą użytkownika.',
    'db.sfTag': 'jeszcze nietestowany z prawdziwym kontem',
    'db.db2Desc':
      'Db2 dla Linux, UNIX i Windows ze sterownikiem w czystym Rust: bez klienta IBM. Uruchamianie, anulowanie, przeglądanie, filtrowanie, szukanie; każde polecenie jest od razu zatwierdzane.',
    'db.db2Tag': 'jeszcze nigdy nie uruchomiony z serwerem',
    'db.kindsNote':
      'Sterowniki są testowane na prawdziwych serwerach w kontenerach; SQLite i DuckDB działają w testach. Wyjątki podano na ich kartach: Cloudflare D1, Snowflake i Db2 powstały na podstawie dokumentacji, a BigQuery sprawdzono na emulatorze.',
    'db.connectEyebrow': 'profil',
    'db.connectHeading': 'Łączenie.',
    'db.connectLead':
      'Połączenie to profil: gdzie, jako kto i jak zabezpieczone. Profile mieszkają w folderach, mają kolor oznaczający ich karty i nigdy nie przechowują haseł.',
    'db.keychainTitle': 'Hasła w pęku kluczy',
    'db.keychainTagline': 'Nie w pliku. Nie w eksporcie.',
    'db.keychainP':
      'Po udanym logowaniu hasło trafia do pęku kluczy systemu: Pęk kluczy w macOS, Menedżer poświadczeń w Windows, Secret Service w Linuxie. Plik z profilami może przeczytać każdy i nie dowie się niczego poufnego.',
    'db.keychainComment': '// tu nigdy nie ma hasła',
    'db.sshTitle': 'Tunel SSH',
    'db.sshTagline':
      'Dla baz, które nie stoją w internecie. Większość nie stoi.',
    'db.sshP':
      'Loguj się przez agenta SSH, klucz lub hasło. Klucz hosta jest sprawdzany w {{code:known_hosts}}; nieznany klucz prosi o potwierdzenie odcisku, a zmieniony zostaje odrzucony. {{code:~/.ssh/config}} jest czytany pod kątem hostów i użytkowników, lecz nic z niego nie jest wykonywane.',
    'db.sshWin': 'shop-live · tunel',
    'db.sshComment': '# Ty → bastion → baza danych',
    'db.tlsTitle': 'TLS tak, jak wymaga Twój serwer',
    'db.tlsTagline': 'Od „wyłączone” po „zweryfikuj wszystko”.',
    'db.tlsP':
      'Wybierz tryb dla połączenia, dodaj własne centrum certyfikacji oraz certyfikat klienta, jeśli serwer go wymaga. Te same ustawienia trafiają do narzędzi kopii zapasowych, więc zrzut działa równie bezpiecznie jak sesja.',
    'db.tlsMode': 'weryfikuj certyfikat i nazwę hosta',
    'db.tlsConnected': 'połączono',
    'db.tlsStatus':
      'PostgreSQL · certyfikat i nazwa hosta zweryfikowane · przez bastion.example.com',
    'db.mUrlTitle': 'Z adresu URL',
    'db.mUrlDesc':
      'Wklej URL połączenia, a profil wypełni się sam. Hasło w URL trafia do pęku kluczy, nie do profilu.',
    'db.mToolsTitle': 'Z innych narzędzi',
    'db.mToolsDesc':
      'Wczytuje połączenia z DBeavera i DataGripa oraz to, co znają {{code:.pgpass}}, {{code:pg_service.conf}}, {{code:.my.cnf}} i zmienne środowiskowe.',
    'db.mExportGlyph': 'eksport',
    'db.mExportTitle': 'Zabierz ze sobą',
    'db.mExportDesc':
      'Wyeksportuj profile do pliku i zaimportuj w innym miejscu. Bez haseł.',
    'db.protEyebrow': 'pomyłkę',
    'db.protHeading': 'Ochrona produkcji.',
    'db.protLead':
      'Każde połączenie ma poziom. Backend klasyfikuje każde polecenie jako odczyt, zapis, DDL lub niebezpieczne i decyduje; okno jedynie wyświetla pytanie.',
    'db.lvFreeGlyph': 'swobodny',
    'db.lvFreeTitle': 'Swobodny',
    'db.lvFreeDesc':
      'Pyta tylko o niebezpieczne operacje: {{code:DELETE}} lub {{code:UPDATE}} bez {{code:WHERE}}, {{code:DROP}}, {{code:TRUNCATE}}.',
    'db.lvAskGlyph': 'pytaj',
    'db.lvAskTitle': 'Pytaj',
    'db.lvAskDesc':
      'Wszystko poza odczytem pyta najpierw o zgodę. Przy niebezpiecznych operacjach wpisujesz nazwę połączenia.',
    'db.lvRoGlyph': 'tylko odczyt',
    'db.lvRoTitle': 'Tylko do odczytu',
    'db.lvRoDesc':
      'Działa wyłącznie odczyt. Edycja, import, kopiowanie do środka i odtwarzanie są blokowane w backendzie.',
    'db.protNote':
      'Ta sama kontrola chroni wszystko, co zapisuje: edytor, tabelę, zmiany struktury, import, kopiowanie tabel, dane testowe, uprawnienia i zamykanie sesji.',
    'db.diffEyebrow': 'dialekt',
    'db.diffHeading': 'Co się różni i jak aplikacja sobie z tym radzi.',
    'db.rowSplit': 'Skrypty dzielone przez',
    'db.t1SplitPg': '{{code:;}}, z cytowaniem dolarowym',
    'db.t1SplitMysql': '{{code:;}} i {{code:DELIMITER}}',
    'db.t1SplitMssql': '{{code:;}} i {{code:GO}}',
    'db.rowQuote': 'Nazwy cytowane jako',
    'db.rowParams': 'Parametry',
    'db.t1Params':
      '{{code::name}}, {{code:${name}}}, {{code:?}}, {{code:$1}}: aktywne formy ustawia się na połączeniu; sterownik wiąże wartości',
    'db.rowAiRo': 'Tylko do odczytu dla asystenta',
    'db.t1RoPg': 'transakcja tylko do odczytu na serwerze',
    'db.t1RoMysql': 'sesja tylko do odczytu na serwerze',
    'db.t1RoMssql': 'transakcja, która jest wycofywana',
    'db.rowBackup': 'Kopia i odtwarzanie',
    'db.t1BkMysql': 'mysqldump lub mariadb-dump, mysql',
    'db.t1BkMssql': 'prosty eksport SQL',
    'db.t1BkSqlite': 'kopia pliku',
    'db.rowNoTools': 'Bez narzędzi',
    'db.t1NoTools': 'prosty eksport SQL zapisany przez aplikację i jego odtwarzanie',
    'db.t2SplitOracle': '{{code:;}}, bloki PL/SQL na linii z {{code:/}}',
    'db.t2SplitCh': '{{code:;}}, z ukośnikami wstecznymi',
    'db.t2SplitDuck': '{{code:;}}, z cytowaniem dolarowym',
    'db.rowBind': 'Wartości wiązane jako',
    'db.t2BindOracle': '{{code::1}}, data jako data',
    'db.t2RoOracle': 'transakcja, która jest wycofywana',
    'db.t2RoCh': '{{code:readonly = 1}} w sesji serwera',
    'db.t2RoDuck': 'tylko struktura: zapytanie mogłoby przeczytać dowolny plik',
    'db.rowTx': 'Transakcje',
    'db.t2TxOracle': 'auto-commit aplikacji lub tryb ręczny',
    'db.t2TxCh': 'brak',
    'db.t2TxDuck': 'tak, jedna baza współdzielona przez wszystkie karty profilu',
    'db.rowMissing': 'Jeszcze brak',
    'db.t2MissOracle': 'plan, monitor, uprawnienia, edycja struktury, kopia',
    'db.t2MissCh': 'edycja wierszy, import, kopiowanie tabel, plan, monitor, uprawnienia',
    'db.t2MissDuck': 'plan, edycja struktury',
    'db.diffNote':
      'Plany, szczegóły obiektów, DDL, diagram ER, porównanie schematów, monitor i uprawnienia czytają katalog każdej bazy z wiązanymi parametrami. Funkcje niedostępne dla danej bazy są ukrywane zamiast zwracać błędy.',

    // ai.html
    'ai.heroEyebrow': 'odczyt dla asystenta',
    'ai.heroTitle': 'Twoja AI pyta. Ty decydujesz, co się wykona.',
    'ai.heroLead':
      'Przez {{a:https://modelcontextprotocol.io|Model Context Protocol}} asystent taki jak Claude Code korzysta z działającej aplikacji: czyta strukturę, uruchamia zapytania tylko do odczytu w ramach limitów i proponuje całą resztę. {{b:Domyślnie wyłączone.}}',
    'ai.chatMsg1': 'Raport zamówień jest wolny. Dlaczego?',
    'ai.chatTool1': 'orders: 6 kolumn, 1 indeks',
    'ai.chatTool2': 'Seq Scan on orders, 48 112 wierszy',
    'ai.chatMsg2':
      'Raport filtruje po {{mono:placed_at}}, a nie ma tam indeksu. Zaproponowałem jego utworzenie: zobaczysz polecenie w aplikacji i uruchomi się dopiero po kliknięciu „Uruchom”.',
    'ai.levelsEyebrow': 'połączenie WHEN …',
    'ai.levelsHeading': 'Cztery poziomy, dla każdego połączenia.',
    'ai.levelsLead':
      'O tym, co wolno asystentowi, decyduje backend – osobno dla każdego połączenia. Asystent nigdy sam nie otwiera połączenia: działa tylko na tych, które Ty otworzysz.',
    'ai.lv1Glyph': 'wył.',
    'ai.lv1Title': 'Wyłączone',
    'ai.lv1Desc':
      'Nic. Połączenie nie jest nawet wymieniane. To ustawienie domyślne i pozostaje nim dla każdego chronionego połączenia, dopóki nie zdecydujesz inaczej.',
    'ai.lv2Glyph': 'struktura',
    'ai.lv2Title': 'Tylko struktura',
    'ai.lv2Desc':
      'Schematy, tabele, kolumny, klucze, DDL. Żadne polecenie asystenta się nie wykonuje, nawet plan: jego szacunki pochodzą z danych.',
    'ai.lv3Glyph': 'odczyt',
    'ai.lv3Title': 'Zapytania w trybie odczytu',
    'ai.lv3Desc':
      'Jedno polecenie odczytu na wywołanie, w sesji ograniczonej do odczytu na serwerze, maksymalnie przez 30 sekund i w poniższych limitach.',
    'ai.lv4Glyph': 'propozycja',
    'ai.lv4Title': 'Zapis jako propozycja',
    'ai.lv4Desc':
      'Asystent może proponować polecenia zapisujące. Każde zobaczysz i wykona się dopiero po Twoim kliknięciu. Połączenie tylko do odczytu nigdy nie zapisuje, nawet w ten sposób.',
    'ai.toolsHeading': 'Osiem narzędzi.',
    'ai.colTool': 'Narzędzie',
    'ai.colNeeds': 'Wymaga',
    'ai.colDoes': 'Co robi',
    'ai.needStructure': 'struktura',
    'ai.needRead': 'odczyt',
    'ai.needReadPropose': 'odczyt / propozycja',
    'ai.t1Desc': 'Wersja i limity',
    'ai.t2Desc':
      'Id, nazwa, typ, otwarte czy nie, poziom. Bez hosta, użytkownika i hasła',
    'ai.t3Desc': 'Schematy lub obiekty jednego schematu',
    'ai.t4Desc': 'Kolumny, klucze, relacje, DDL',
    'ai.t5Desc': '{{b:Jedno}} polecenie odczytu, z limitami',
    'ai.t6Desc': 'Szacowany plan, bez wykonania',
    'ai.t7Desc': 'Tekst w nowej karcie. Nic się nie uruchamia',
    'ai.t8Desc': 'Propozycja dla Ciebie. Uruchomi się dopiero po kliknięciu',
    'ai.readingEyebrow': 'podwójnie',
    'ai.readingHeading': 'Co oznacza „odczyt”.',
    'ai.readingLead':
      'Dwie blokady, nie jedna. Polecenie musi zostać uznane za odczyt przez tę samą kontrolę, która chroni produkcję. Dodatkowo działa na osobnej sesji, której {{b:serwer}} pozwala wyłącznie na odczyt.',
    'ai.r1Title': 'Transakcje tylko do odczytu',
    'ai.r1Desc':
      '{{code:default_transaction_read_only}} w sesji asystenta.',
    'ai.r2Title': 'Sesja tylko do odczytu',
    'ai.r2Desc': '{{code:SET SESSION TRANSACTION READ ONLY}}.',
    'ai.r3Desc': 'Pragma ustawiana jest na czas wywołania i cofana po nim.',
    'ai.r4Title': 'Wycofywane',
    'ai.r4Desc':
      'Nie mają takiego przełącznika sesji: polecenie działa w transakcji, która zawsze jest wycofywana.',
    'ai.r5Desc':
      'Ustawiane w sesji serwera bez możliwości zdjęcia. Funkcje tabel sięgające na zewnątrz ({{code:url}}, {{code:file}}, {{code:remote}}) nie są uznawane za odczyt.',
    'ai.r6Title': 'Tylko struktura',
    'ai.r6Desc':
      'Zapytanie mogłoby tam odczytać dowolny plik komputera, więc dla asystenta żadne nie jest uruchamiane.',
    'ai.r7Glyph': 'jedno polecenie',
    'ai.r7Title': 'Brak sterowania sesją',
    'ai.r7Desc':
      '{{code:BEGIN}}, {{code:COMMIT}}, {{code:USE}}, {{code:SET}} i podobne nie są traktowane jako odczyt.',
    'ai.r8Title': 'Limit czasu',
    'ai.r8Desc': 'Wywołanie kończy się najpóźniej po trzydziestu sekundach.',
    'ai.limitsHeading': 'Co może wyjść na zewnątrz.',
    'ai.limitsLead':
      'Wszystko, co przeczyta asystent, trafia do niego i do jego dostawcy. Dlatego odpowiedzi mają limity, a każde wywołanie jest widoczne.',
    'ai.stat1': 'wierszy w odpowiedzi domyślnie, maksymalnie 1 000',
    'ai.stat2': 'znaków w odpowiedzi domyślnie',
    'ai.stat3': 'znaków na wartość, potem przycięcie z adnotacją',
    'ai.stat4': 'token między pomocnikiem asystenta a aplikacją',
    'ai.faq1Q': 'Ukryte kolumny',
    'ai.faq1P1':
      'Kolumny, których {{b:nazwa}} zawiera {{code:password}}, {{code:passwd}}, {{code:pwd}}, {{code:secret}}, {{code:token}}, {{code:api_key}}, {{code:private_key}}, {{code:credential}} albo własny wzorzec, wracają jako {{code:[hidden]}}.',
    'ai.faq1P2':
      'To filtr oparty na nazwach i otwarcie to mówi: alias ({{code:SELECT password AS x}}) lub wyrażenie go omija. Jeśli potrzebujesz pewności, ustaw połączenie na „tylko struktura” lub daj asystentowi własnego użytkownika bazy bez praw do tych kolumn.',
    'ai.faq2Q': 'Propozycje',
    'ai.faq2P1':
      '{{code:propose_query}} pokazuje polecenie, połączenie i uzasadnienie asystenta jako czysty tekst. „Uruchom” otwiera kartę i wykonuje polecenie jak wpisane przez Ciebie: z ochroną połączenia i w historii. Asystent dowiaduje się tylko, czy wyraziłeś zgodę, ile wierszy zmieniono albo jaki jest początek błędu.',
    'ai.faq2P2':
      'Każda propozycja ma własne okno, przycisk „Uruchom” jest przez chwilę nieaktywny, aby uniknąć przypadkowego kliknięcia, a po pięciu minutach wygasa. Polecenia z niewidocznymi znakami lub zmianą kierunku pisma są odrzucane: uruchamia się dokładnie to, co czytasz.',
    'ai.faq3Q': 'Podgląd tego, co się dzieje',
    'ai.faq3P1':
      'Pasek stanu wyświetla „AI połączone”, gdy asystent jest podłączony. Okno prowadzi protokół każdego wywołania w pamięci: narzędzie, połączenie, polecenie, wiersze, wynik. „Rozłącz” odcina wszystkich asystentów; wyłączenie sterowania zamyka port i usuwa plik z tokenem.',
    'ai.faq4Q': 'Dane nie są instrukcjami',
    'ai.faq4P1':
      'Tekst z bazy (wartości, nazwy, komentarze) może udawać polecenie dla asystenta. Aplikacja niczego z danych nie wykonuje i oznacza je asystentowi jako dane. Czy asystent się do tego zastosuje, nie zależy od aplikacji — dlatego każdy zapis wymaga Twojego kliknięcia na czytelny SQL.',
    'ai.faq5Q': 'Błędy',
    'ai.faq5P1':
      'Jeśli zawiedzie polecenie wymieniające ukryty wzorzec, asystent dowie się tylko o błędzie: treść komunikatu błędu mogłaby cytować wartości.',
    'ai.setupHeading': 'Konfiguracja w czterech krokach.',
    'ai.step1': '{{b:1.}} Menu {{b:Schemat → Sterowanie AI (MCP) …}}, włącz.',
    'ai.step2': '{{b:2.}} Wybierz dla każdego połączenia, co wolno asystentowi.',
    'ai.step3':
      '{{b:3.}} „Kopiuj polecenie dla Claude Code” i uruchom w terminalu lub skopiuj wpis do pliku konfiguracyjnego innego asystenta.',
    'ai.step4':
      '{{b:4.}} „Testuj połączenie” uruchamia pomocnika tak jak asystent i odpytuje przez niego aplikację.',
    'ai.setupNote1':
      'Pomocnik {{code:schema-commander-mcp}} jest dostarczany obok aplikacji. Mówi MCP po stdio, nie zna żadnej bazy i nic nie zapisuje.',
    'ai.codeComment1': '# w terminalu',
    'ai.codeComment2': '# jak rozmawiają elementy',
    'ai.setupNote2':
      'Aplikacja nasłuchuje tylko przy włączonym sterowaniu, wyłącznie na {{code:127.0.0.1}}, na losowym porcie. Port i token są w pliku czytelnym tylko dla Twojego użytkownika.',
    'ai.ctaTechNotes': 'Notatki techniczne',

    // keyboard.html
    'kb.heroEyebrow': 'klawisze',
    'kb.heroTitle': 'Ręce na klawiaturze.',
    'kb.heroLead':
      'Każda funkcja aplikacji to akcja. Akcja ma nazwę, miejsce w menu, wpis w palecie poleceń ({{kbd:Cmd/Ctrl+Shift+P}}) i skrót, który możesz zmienić.',
    'kb.shortcutsEyebrow': 'skróty dla każdego systemu',
    'kb.shortcutsHeading': 'Domyślne skróty.',
    'kb.shortcutsLead':
      'Dwa naciśnięcia po sobie to akord: {{kbd:⌘K}} {{kbd:⌘X}} oznacza naciśnięcie pierwszego, a potem drugiego. Zmień dowolny w edytorze skrótów, {{kbd:Cmd/Ctrl+K}} {{kbd:Cmd/Ctrl+S}}. Klawisze samego edytora (kopiuj, wklej, cofnij, znajdź) zostają przy edytorze.',
    'kb.filterPlaceholder': 'Filtruj … wpisz „plan” lub „wynik”',
    'kb.filterAria': 'Filtruj skróty',
    'kb.colAction': 'Akcja',
    'kb.none':
      'Żaden skrót nie pasuje. Akcja może istnieć bez domyślnego klawisza: sprawdź w palecie poleceń.',
    'kb.note':
      'Akcje bez domyślnego skrótu nie są tu wymienione. Wszystkie znajdują się w palecie poleceń i w menu.',
    'kb.widgetsEyebrow': 'fokus',
    'kb.widgetsHeading': 'Gdzie działa dany klawisz.',
    'kb.widgetsLead':
      'Skrót nigdy nie zaskoczy Cię w złym miejscu: zwykłe klawisze nie wywołają akcji podczas pisania, a tabela ma własne skróty.',
    'kb.w1Glyph': 'edytor',
    'kb.w1Title': 'W edytorze SQL',
    'kb.w1Desc':
      'Kopiuj, wytnij, wklej, zaznacz wszystko, cofnij, znajdź ({{kbd:Cmd/Ctrl+F}}, {{kbd:F3}}) i podpowiedzi ({{kbd:Ctrl+Space}}) należą do edytora. Zwykłe klawisze i znaki z AltGr to zawsze tekst.',
    'kb.w2Glyph': 'tabela',
    'kb.w2Title': 'W wyniku',
    'kb.w2Desc':
      'Strzałki, {{kbd:Shift}} + strzałki dla zakresu, {{kbd:Cmd/Ctrl+F}} szuka w wyniku (nie w edytorze), {{kbd:F2}} edytuje komórkę, {{kbd:F4}} podąża za kluczem obcym.',
    'kb.w3Glyph': 'drzewo · menu · dialog',
    'kb.w3Title': 'W listach, menu i dialogach',
    'kb.w3Desc':
      'Drzewa, menu, listy i separatory działają zgodnie z praktykami ARIA: strzałki, {{kbd:Home}}, {{kbd:End}}, wpisywanie aby znaleźć, {{kbd:Esc}} zamyka.',
    'kb.faqEyebrow': 'pytania',
    'kb.faqHeading': 'Częste pytania.',
    'kb.faq1Q': 'Gdzie są moje hasła?',
    'kb.faq1P':
      'W pęku kluczy systemu (Pęk kluczy w macOS, Menedżer poświadczeń w Windows, Secret Service w Linuxie) albo nigdzie: połączenie może pytać za każdym razem. Plik z profilami połączeń nigdy nie zawiera sekretów, podobnie jak jego eksport.',
    'kb.faq2Q': 'Czy aplikacja wysyła cokolwiek w świat?',
    'kb.faq2P':
      'Nie. Brak konta, telemetrii i sprawdzania aktualizacji. Aplikacja komunikuje się wyłącznie z bazami, do których ją podłączysz, oraz z serwerem SSH, jeśli ustawisz tunel. Sterowanie AI jest wyłączone, dopóki go nie włączysz, a wtedy nasłuchuje tylko na tym komputerze.',
    'kb.faq3Q': 'Co stanie się z tekstem po awarii aplikacji?',
    'kb.faq3P':
      'Każda karta zapisuje kopię chwilę po pisaniu. Po restarcie lub awarii karty wracają z tekstem, połączeniem i pozycją kursora. Dlatego nic nie pyta „zapisać?”. Karta będąca plikiem {{code:.sql}} zapisuje się do niego skrótem {{kbd:Cmd/Ctrl+S}}, zachowując kodowanie.',
    'kb.faq4Q': 'Czy mogę przypadkiem uszkodzić produkcję?',
    'kb.faq4P':
      'Znacznie trudniej. Nadaj połączeniu poziom ochrony: „pytaj” wymaga zgody przed wszystkim poza odczytem, a „tylko do odczytu” blokuje wszystko inne. Polecenie klasyfikuje backend, nie okno. Edycja danych, import, kopiowanie tabel i zmiana struktury przechodzą przez tę samą kontrolę.',
    'kb.faq5Q': 'Jak duży może być wynik?',
    'kb.faq5P':
      'Wyniki przechowuje backend – najpierw w pamięci, a powyżej ustawialnego limitu w pliku. Tabela pobiera tylko widoczne wiersze. Sortowanie, filtrowanie, szukanie i statystyki zaznaczenia działają na zapisanym wyniku bez powtarzania zapytania.',
    'kb.faq6Q': 'Dlaczego Windows ostrzega przy pierwszym uruchomieniu?',
    'kb.faq6P':
      'Aplikacja dla macOS jest podpisana certyfikatem Apple Developer ID i notaryzowana przez Apple, więc otwiera się jak każda inna aplikacja. Instalatory dla Windows nie są jeszcze podpisane, więc SmartScreen nie rozpoznaje wydawcy: wybierz „Więcej informacji” i „Uruchom mimo to”. Źródłem każdego wydania jest tag na GitHubie; pakiety buduje tam publiczny workflow.',
    'kb.faq7Q': 'W czym to jest zbudowane?',
    'kb.faq7P':
      'Tauri 2 z backendem w Rust i oknem w Angularze. Edytor SQL to {{a:https://krocon.de/products/editlicious/|editlicious}}, a tabele to {{a:https://gui.expert|GuiExpert Table}}. Każdy pakiet zawiera licencje składników; pokazuje je Pomoc → O aplikacji.',
  };

  TRANSLATIONS.ru = {
    // Page metadata
    'meta.index.title':
      'Schema Commander – клавиатурный SQL-клиент для macOS, Windows и Linux',
    'meta.index.description':
      'Schema Commander – быстрый SQL-клиент с управлением с клавиатуры для PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, ClickHouse, DuckDB и SQLite: редактор с автодополнением, результаты в Rust, редактирование с предпросмотром, планы, ER-диаграммы и управление ИИ. Бесплатно и open source (MIT).',
    'meta.index.ogTitle': 'Schema Commander – запрашивайте, читайте, меняйте, фиксируйте',
    'meta.index.ogDescription':
      'Клавиатурный SQL-клиент для macOS, Windows и Linux. PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, ClickHouse, DuckDB, SQLite. Бесплатно и open source.',
    'meta.features.title': 'Возможности – Schema Commander',
    'meta.features.description':
      'Всё, что умеет Schema Commander: SQL с автодополнением и форматированием, чтение больших результатов, редактирование с предпросмотром, планы, диаграммы и сравнение схем, резервные копии, импорт, монитор и права.',
    'meta.features.ogTitle': 'Возможности – Schema Commander',
    'meta.features.ogDescription':
      'SQL с автодополнением и форматированием, большие результаты, редактирование с предпросмотром, планы запросов, ER-диаграммы, сравнение схем, копии, монитор и права.',
    'meta.databases.title': 'Базы данных и подключения – Schema Commander',
    'meta.databases.description':
      'Schema Commander подключается к PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, ClickHouse, Trino, Firebird, BigQuery, Snowflake, Db2, DuckDB и SQLite, а также CockroachDB, TimescaleDB, YugabyteDB, libSQL/Turso и Cloudflare D1: профили, системное хранилище паролей, SSH-туннели, TLS, импорт и защита продакшена.',
    'meta.databases.ogTitle': 'Базы данных и подключения – Schema Commander',
    'meta.databases.ogDescription':
      'Девятнадцать типов СУБД, профили в папках, системное хранилище ключей, SSH-туннели, TLS, импорт подключений и защита продакшена.',
    'meta.ai.title': 'Управление ИИ через MCP – Schema Commander',
    'meta.ai.description':
      'ИИ-ассистент на этом же компьютере может работать со Schema Commander по Model Context Protocol: читать структуру, выполнять читающие запросы в пределах лимитов и предлагать запросы на подтверждение. Восемь инструментов, четыре уровня на подключение, по умолчанию выключено.',
    'meta.ai.ogTitle': 'Управление ИИ через MCP – Schema Commander',
    'meta.ai.ogDescription':
      'Восемь MCP-инструментов, четыре уровня доступа на подключение, режим только чтения и подтверждение каждой записи. По умолчанию выключено.',
    'meta.keyboard.title': 'Клавиатура и вопросы – Schema Commander',
    'meta.keyboard.description':
      'Все стандартные сочетания клавиш Schema Commander для macOS, Windows и Linux и ответы на частые вопросы.',
    'meta.keyboard.ogTitle': 'Клавиатура и вопросы – Schema Commander',
    'meta.keyboard.ogDescription':
      'Все стандартные сочетания клавиш Schema Commander для macOS, Windows и Linux и ответы на частые вопросы.',

    // Common UI
    'common.skip': 'Перейти к содержимому',
    'common.navAria': 'Страницы',
    'common.navFeatures': 'Возможности',
    'common.navDatabases': 'Базы данных',
    'common.navAi': 'Управление ИИ',
    'common.navKeyboard': 'Клавиатура',
    'common.navDownload': 'Скачать',
    'common.langLabel': 'Язык',
    'common.allFeatures': 'Все возможности',
    'common.ctaHeading': 'Запустите его.',
    'common.ctaDownloadGh': 'Скачать с GitHub',
    'common.ctaNote':
      'Бесплатно и с открытым исходным кодом под лицензией MIT. Приложение для macOS подписано и нотаризовано; установщики для Windows пока не подписаны.',
    'common.footerGithub': 'Исходный код на GitHub',
    'common.footerIssues': 'Сообщить о проблеме',
    'common.footerLicense': 'Лицензия MIT',
    'common.footerImprint': 'Выходные данные и конфиденциальность (krocon.de)',
    'common.footerPrivacy':
      '© Marc Kronberg. Эта страница не ставит cookie и ничего не загружает с других серверов.',
    'common.chatAria': 'Пример диалога',
    'common.schemeDark': 'Тёмная',
    'common.schemeLight': 'Светлая',
    'common.or': 'или',

    // Dynamic strings
    'dynamic.demoRowsOne': '{count} строка',
    'dynamic.demoRowsFew': '{count} строки',
    'dynamic.demoRowsMany': '{count} строк',
    'dynamic.demoRowsOther': '{count} строки',
    'dynamic.demoRowsOf': '{shown} из {total} строк',
    'dynamic.demoSelectHint':
      'Выделите ячейки: строка состояния посчитает итоги',
    'dynamic.demoCount': 'Кол-во {count}',
    'dynamic.demoStats':
      'Кол-во {count} · Сумма {sum} · Средн. {avg} · Мин {min} · Макс {max}',

    // Shared scene snippets
    'scene.join': 'join',
    'scene.table': 'таблица',
    'scene.view': 'представление',
    'scene.twoConditions': '2 условия · параметры связаны',
    'scene.threeChanges': '3 изменения',
    'scene.editSummary': '1 изменена · 1 новая · 1 к удалению',
    'scene.previewSql': 'Предпросмотр SQL',
    'scene.writeCmdS': 'Записать ⌘S',
    'scene.write': 'Записать',
    'scene.planOp': 'операция',
    'scene.planRows': 'строки',
    'scene.planOwnTime': 'собств. время',
    'scene.planHintFull':
      'Больше всего времени ушло на «Seq Scan on orders». Ожидалось 900 строк, получено 48 112: возможно, статистика устарела.',
    'scene.planHintShort':
      'Ожидалось 900 строк, получено 48 112: возможно, статистика устарела.',
    'scene.production': 'ПРОДАКШЕН',
    'scene.asksBeforeWrite': 'спрашивает перед любой записью',
    'scene.runOnLive': 'Выполнить на shop-live?',
    'scene.writesInTx':
      'Запрос изменяет данные. Он выполняется в транзакции: до фиксации вы увидите, сколько строк затронуто.',
    'scene.cancel': 'Отмена',
    'scene.run': 'Выполнить',

    // index.html
    'index.heroEyebrow': 'SQL-клиент · macOS · Windows · Linux',
    'index.heroTitle': 'Запросить. Прочесть. Изменить. {{accent:Зафиксировать.}}',
    'index.heroLead':
      'SQL-клиент для тех, кто не убирает руки с клавиатуры. {{b:PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, ClickHouse, DuckDB и SQLite}} в одном окне; результаты остаются в Rust-бэкенде, а таблица подгружает лишь видимые строки.',
    'index.heroNote':
      'Бесплатно и с открытым кодом (MIT). Без аккаунта и телеметрии.',
    'index.demoAria':
      'Интерактивное демо Schema Commander, имитируется в браузере',
    'index.demoEditorAria': 'Запрос',
    'index.demoRun': 'Выполнить {{kbd:⌘↵}}',
    'index.demoTop': 'Лучшие клиенты',
    'index.demoOpen': 'Не отправлены',
    'index.demoMonth': 'Выручка по месяцам',
    'index.demoFilterPlaceholder': 'Фильтр результата … например, «se» или «open»',
    'index.demoFilterAria': 'Фильтровать строки демо-результата',
    'index.demoEmpty': 'Ни одна строка не подходит под фильтр.',
    'index.demoHintTry':
      '{{b:Попробуйте:}} выберите запрос или таблицу, нажмите на заголовок для сортировки, выделите ячейки, введите фильтр.',
    'index.demoHintSim':
      'Имитация в браузере. Настоящее приложение обращается к реальной БД.',
    'index.marqueeAria': 'Что поддерживается',
    'index.marqueeSsh': 'SSH-туннель',
    'index.marqueeTls': 'TLS со своим CA',
    'index.numbersEyebrow': 'что внутри',
    'index.numbersHeading':
      'Строки остаются в Rust. Окно показывает срез.',
    'index.numbersLead':
      'Результат хранится в бэкенде — в памяти, а сверх лимита на диске. Сортировка, фильтрация, поиск, подсчёт и сравнение идут там же, поэтому окно никогда не держит больше, чем рисует.',
    'index.stat1': 'видов баз данных, с которыми тестируются драйверы',
    'index.stat2': 'действий, каждое со сменным сочетанием клавиш',
    'index.stat3': 'цветовых схем, все уровня WCAG AA, плюс свои',
    'index.stat4': 'раз вопрос «сохранить?»: каждый текст под страховкой',
    'index.numbersNote':
      'Проверено на PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, ClickHouse, DuckDB, SQLite, CockroachDB, TimescaleDB и YugabyteDB, Trino, libSQL и Firebird; также подключается к BigQuery, Snowflake, Db2 и Cloudflare D1. {{a:databases.html|Чем они отличаются и что ещё не проверено}}',
    'index.tourEyebrow': 'от вопроса к ответу за шесть шагов',
    'index.tourHeading':
      'От «где этот заказ?» к нужной строке — и дальше к исправлению.',
    'index.step1DataTitle': 'query.sql · автодополнение',
    'index.step1Eyebrow': 'автодополнение',
    'index.step1Title': 'Знает вашу схему. Даже условие JOIN.',
    'index.step1P1':
      'Таблицы после {{code:FROM}}, колонки псевдонима после {{code:o.}}, а после {{code:JOIN}} — готовое условие из внешнего ключа.',
    'index.step1P2':
      'Ошибка подчёркивается точно там, куда указала база, а рядом показаны код, подробности и подсказка.',
    'index.step2Eyebrow': 'таблицы как таблицы',
    'index.step2Title': 'Фильтруйте, сортируйте, идите по ключу.',
    'index.step2P1':
      'Откройте таблицу и отфильтруйте условиями; значения всегда передаются параметрами, никогда не встраиваются в SQL. Сортировка идёт на сервере.',
    'index.step2P2':
      '{{kbd:F4}} на {{code:customer_id = 3}} откроет этого клиента, а {{kbd:Alt+F7}} покажет все таблицы, ссылающиеся на строку, с количеством записей.',
    'index.step3DataTitle': 'products · 3 изменения',
    'index.step3Eyebrow': 'редактирование данных',
    'index.step3Title': 'Меняйте ячейки. Пока вы пишете, ничего не отправляется.',
    'index.step3P1':
      'Правки собираются и подсвечиваются: изменённые, новые, на удаление. Посмотрите SQL, отмените лишнее и запишите всё одной транзакцией: все строки или ни одной.',
    'index.step3P2':
      'Строка, которую тем временем изменил кто-то другой, не перезаписывается — вы получите предупреждение.',
    'index.step4DataTitle': 'query.sql · план',
    'index.step4Eyebrow': 'план выполнения',
    'index.step4Title': 'Видно, куда уходит время.',
    'index.step4P1':
      'План любой базы в одной древовидной таблице: расчётные и фактические строки, собственное и общее время. Дорогая операция и неверная оценка выделяются с пояснением словами.',
    'index.step4P2':
      '«С выполнением» запускает запрос в транзакции, которая затем откатывается.',
    'index.step5DataTitle': 'shop · ER-диаграмма',
    'index.step5Eyebrow': 'ER-диаграмма',
    'index.step5Title': 'Схема в виде рисунка.',
    'index.step5P1':
      'Вся схема целиком или одна таблица с соседями. Располагается автоматически, таблицы можно двигать, а те же сведения доступны в виде списков.',
    'index.step5P2': 'Экспорт в SVG, Mermaid или DBML.',
    'index.step6DataTitle': 'shop-live · продакшен',
    'index.step6Eyebrow': 'защита',
    'index.step6Title': 'Продакшен предупреждает. И переспрашивает.',
    'index.step6P1':
      'У каждого подключения свой уровень: свободно, спрашивать перед записью или только чтение. Каждый запрос классифицируется в бэкенде, окно лишь задаёт вопрос.',
    'index.step6P2':
      'Транзакции показывают состояние, полученное от сервера; закрытие вкладки с открытой транзакцией запрашивает подтверждение.',
    'index.step6More': 'Все возможности подробно',
    'index.moreEyebrow': 'остальные инструменты',
    'index.moreHeading': 'Детали, которых не хватает в других клиентах.',
    'index.bento1Title': 'Параметры',
    'index.bento1Desc':
      '{{code::name}}, {{code:${name}}}, {{code:?}} или {{code:$1}}: приложение запрашивает значения при запуске, запоминает их для вкладки и передаёт драйверу. Значение никогда не попадает в SQL-текст, историю или лог.',
    'index.bento2Title': 'Итоги выделения',
    'index.bento2Desc':
      'Выделите ячейки, и строка состояния сложит их. Точно: сумма {{code:NUMERIC(38,10)}} верна до последнего знака.',
    'index.bento3Title': 'Переход к чему угодно',
    'index.bento3Desc':
      'Несколько букв находят таблицу, представление, процедуру, колонку, вкладку или подключение по всем схемам. По началам слов, даже с опечатками.',
    'index.bento4Title': 'Копировать как, экспорт',
    'index.bento4Desc':
      'Выделение в TSV, CSV, JSON, Markdown, HTML, {{code:INSERT}}, {{code:IN (…)}} или {{code:WHERE}}. Весь результат в файл, включая Excel и gzip, фоновой задачей с отменой.',
    'index.bento5Title': 'Панель значения',
    'index.bento5Desc':
      'Полное содержимое ячейки рядом с таблицей: длинный текст, отформатированные JSON и XML, бинарные данные в hex или как изображение. 50 МБ в одной ячейке не тормозят работу.',
    'index.bento6Glyph': '≠ результат 1 · результат 2',
    'index.bento6Title': 'Сравнение двух результатов',
    'index.bento6Desc':
      'По ключевым колонкам или по позиции, с допусками. Повторите запрос и посмотрите, что изменилось. Вычисляется в Rust даже на миллионах строк.',
    'index.bento7Title': 'Сохранённые запросы и сниппеты',
    'index.bento7Desc':
      'Обычные файлы {{code:.sql}} в выбранной папке с именем и тегами в заголовке комментария — удобно хранить в Git. {{code:sel}} + {{kbd:Tab}} разворачивается в шаблон с полями.',
    'index.bento8Title': 'Импорт файла',
    'index.bento8Desc':
      'Предпросмотр, сопоставление по именам и предложенный {{code:CREATE TABLE}}. Запись через связанные параметры: всё или ничего либо блоками.',
    'index.bento9Title': 'Копирование между серверами',
    'index.bento9Desc':
      'Таблицы из одного подключения в другое, в том числе между разными СУБД. Типы сопоставляются, а любая возможная потеря называется заранее.',
    'index.bento10Title': 'Графики',
    'index.bento10Desc':
      'Линии, столбцы и точечные диаграммы из результата. Миллион точек прореживается в Rust без потери пиков.',
    'index.dbEyebrow': 'семь драйверов, одиннадцать баз',
    'index.dbHeading': 'Ваши базы данных. Даже за туннелем.',
    'index.dbLead':
      'Профили в папках с цветными метками, пароли только в системном хранилище ключей. Подключение создаётся из URL или из настроек DBeaver, DataGrip, {{code:.pgpass}} и {{code:.my.cnf}}.',
    'index.flowAria':
      'PostgreSQL, MySQL и MariaDB, SQL Server и Oracle и ClickHouse подключаются к Schema Commander напрямую или через SSH-туннель; файлы SQLite и DuckDB открываются напрямую',
    'index.flowPgSub': 'и три родственных',
    'index.flowMysqlSub': 'один драйвер, оба варианта',
    'index.flowMssqlSub': 'пакеты GO · блоки PL/SQL',
    'index.flowChSub': 'по HTTP · для чтения',
    'index.flowSqliteSub': 'файлы · Parquet, CSV, JSON',
    'index.flowTunnel': 'TLS · SSH-туннель',
    'index.flowTunnelSub': 'ключ хоста проверяется',
    'index.flowListPg':
      'и всё, что говорит на его протоколе: CockroachDB, TimescaleDB, YugabyteDB',
    'index.flowListMssql':
      'пакеты GO, блоки PL/SQL; Oracle без Instant Client',
    'index.flowListCh': 'по HTTP, для чтения и анализа',
    'index.flowListFb': 'драйверы на чистом Rust, без установки клиента',
    'index.flowListSqlite':
      'файлы на диске; DuckDB также читает Parquet, CSV и JSON',
    'index.flowListTunnel':
      'свой CA, клиентский сертификат, проверка ключа хоста',
    'index.dbMore': 'Подключение, туннели и различия между СУБД',
    'index.aiEyebrow': 'чтение для ассистента',
    'index.aiHeading': 'Пусть ИИ спрашивает. Что запускать — решаете вы.',
    'index.aiLead':
      'По Model Context Protocol ассистент на этом же компьютере читает структуру, выполняет читающие запросы в заданных лимитах и предлагает команды. Любая запись ждёт вашего клика по читаемому SQL.',
    'index.aiNote':
      'По умолчанию выключено. Пока выключено — никаких открытых портов. У каждого подключения свой уровень.',
    'index.aiMore': 'Восемь инструментов, четыре уровня, модель безопасности',
    'index.chatMsg1': 'Какие клиенты не делали заказов с марта?',
    'index.chatTool1': 'shop · public: 4 таблицы',
    'index.chatTool3': 'только чтение · 3 строки',
    'index.chatTool4': 'запрос в новой вкладке',
    'index.chatMsg2':
      'Трое: Dana Kowalski, Emre Yilmaz и Hana Novak. Их последние заказы были в феврале. Запрос открыт в новой вкладке, если захотите его поправить.',
    'index.schemesEyebrow': 'схема = …',
    'index.schemesHeading': 'Семнадцать цветовых схем. Все проходят WCAG AA.',
    'index.schemesLead':
      'От One Dark и Solarized Light до C64. Редактор и таблица следуют каждой схеме, режим «как в системе» берёт выбранные вами светлую и тёмную, а живой редактор позволяет создать свою.',
    'index.schemesAria': 'Цветовая схема',
    'index.schemeComment': '-- выручка по странам за этот год',
    'index.schemeRows': '6 строк',
    'index.schemeStats': 'Кол-во 2 · Сумма 22 347,25 · Средн. 11 173,63',
    'index.schemesNote':
      'Цвета выше — реальные значения каждой схемы, а не скриншоты.',
    'index.platformsEyebrow': 'одно приложение, три системы',
    'index.platformsHeading': 'macOS, Windows и Linux.',
    'index.platformsLead':
      'Построено на Tauri, Rust и Angular. Редактор — editlicious, таблицы — GuiExpert Table. Шесть языков (английский, немецкий, французский, испанский, польский и русский), определяются по системе или переключаются на лету.',
    'index.osMac':
      'Apple Silicon и Intel в одном универсальном приложении с нативным меню.',
    'index.osWin':
      'Строка меню рисуется самим окном, с теми же действиями и клавишами.',
    'index.osWinPkg': 'установщик · .msi',
    'index.osLinux': 'Для окружений с WebKitGTK.',
    'index.page1Desc': 'Всё, что умеет клиент, глава за главой.',
    'index.page2Desc': 'Подключение, туннели, защита, различия.',
    'index.page3Desc': 'MCP: что ассистенту можно, а что нельзя.',
    'index.page4Desc': 'Все сочетания клавиш по системам и ответы на вопросы.',
    'index.ctaReadSource': 'Открыть исходный код',

    // features.html
    'features.heroTitle': 'Всё, что он умеет.',
    'features.heroLead':
      'Шесть глав: написать запрос, прочесть ответ, изменить данные, разобраться со схемой, управлять сервером и настроить приложение под себя.',
    'features.subnavAria': 'Главы',
    'features.ch1': '1 · Писать',
    'features.ch2': '2 · Читать',
    'features.ch3': '3 · Менять',
    'features.ch4': '4 · Понимать',
    'features.ch5': '5 · Управлять',
    'features.ch6': '6 · Приложение',
    'features.writeEyebrow': 'глава 1 · писать',
    'features.writeHeading': 'Редактор, который знает базу.',
    'features.writeLead':
      'Вкладки, которые никогда не спрашивают «сохранить?», автодополнение из каталога и запуск выделения, запроса под курсором или всего скрипта.',
    'features.runTitle': 'Запуск',
    'features.runTagline': 'Выделение, запрос или весь скрипт.',
    'features.runP1':
      'Скрипт разбивается по правилам своей СУБД: dollar-quoting в PostgreSQL, {{code:DELIMITER}} в MySQL, {{code:GO}} в SQL Server, блоки PL/SQL в Oracle. Каждый запрос получает вкладку результата с заголовком и числом строк, сообщения приходят с таймингами.',
    'features.runP2':
      'Отмена останавливает запрос на сервере, сохраняя сессию. Лимит времени задаётся по желанию.',
    'features.runKeys':
      '{{kbd:Cmd/Ctrl+Enter}} запрос · {{kbd:Cmd/Ctrl+Shift+Enter}} скрипт · {{kbd:Cmd/Ctrl+.}} отмена',
    'features.runPill2': '2 · status · 3 строки',
    'features.runPill3': '3 · выполняется …',
    'features.compTitle': 'Автодополнение',
    'features.compTagline': 'Таблицы, колонки псевдонима и условие JOIN.',
    'features.compP1':
      'После {{code:FROM}} предлагаются таблицы и представления, после {{code:o.}} — колонки того, что обозначает {{code:o}}, после {{code:JOIN}} — условие по внешнему ключу. Ключевые слова и типы соответствуют базе вкладки.',
    'features.compP2':
      '«Переход к чему угодно» находит таблицу, представление, процедуру, колонку, вкладку или подключение по всем схемам по паре букв.',
    'features.compKeys':
      '{{kbd:Ctrl+Space}} дополнить · {{kbd:Cmd/Ctrl+P}} перейти к чему угодно',
    'features.errTitle': 'Ошибки прямо на месте',
    'features.errTagline': 'Подчёркнуты в редакторе, объяснены рядом.',
    'features.errP1':
      'Место, указанное базой, подчёркивается, и курсор переходит туда. Код, подробности и подсказка сервера показаны раздельно, а не одной длинной строкой.',
    'features.errHint':
      '{{b:column "contry" does not exist}} · Подсказка: возможно, имелось в виду «customers.country». · строка 1, столбец 14',
    'features.fmtTitle': 'Форматирование SQL',
    'features.fmtTagline':
      'Меняются только пробелы и регистр ключевых слов. С проверкой.',
    'features.fmtP1':
      'Выделение, запрос или скрипт одним шагом отмены. Регистр ключевых слов, отступы, ширина строки, запятые и {{code:AND}}/{{code:OR}} настраиваются с живым предпросмотром.',
    'features.fmtP2':
      'Строки, комментарии и экранированные имена не затрагиваются: форматер сверяет токены результата с исходным текстом и не меняет текст при расхождении.',
    'features.fmtKeys':
      '{{kbd:Cmd/Ctrl+Shift+F}} форматировать · {{kbd:Cmd/Ctrl+/}} комментарий',
    'features.fmtWin': 'до · после',
    'features.mParamTitle': 'Параметры',
    'features.mParamDesc':
      'Запрашиваются при запуске, запоминаются на вкладке и связываются драйвером. Повтор с теми же значениями — {{kbd:Cmd/Ctrl+Alt+Enter}}.',
    'features.mTabsGlyph': 'вкладки',
    'features.mTabsTitle': 'Вкладки, которые берегут текст',
    'features.mTabsDesc':
      'У каждой вкладки свои подключение и сессия. Текст сохраняется по мере набора и возвращается после перезапуска или сбоя.',
    'features.mSavedTitle': 'Сохранённые запросы',
    'features.mSavedDesc':
      'Обычные файлы в выбранной папке с названием, описанием и тегами в шапке комментария. Боковая панель с поиском и предпросмотром.',
    'features.mSnipTitle': 'Сниппеты',
    'features.mSnipDesc':
      'Короткое слово и {{kbd:Tab}} превращаются в запрос с полями перехода по Tab. Набор для каждой СУБД плюс свои.',
    'features.mHistGlyph': 'история',
    'features.mHistTitle': 'История',
    'features.mHistDesc':
      'Каждый запрос с подключением, временем и итогом, с поиском. Можно отключить и безвозвратно очистить.',
    'features.mSplitGlyph': 'разделение',
    'features.mSplitTitle': 'Две группы вкладок',
    'features.mSplitDesc':
      'Рядом или друг над другом, результат снизу или сбоку от редактора, скрыт или развёрнут, плюс режим дзен.',
    'features.readEyebrow': 'глава 2 · читать',
    'features.readHeading': 'Результат — больше, чем таблица.',
    'features.readLead':
      'Он остаётся в бэкенде. Окно запрашивает видимый срез и готовые ответы: сортировку, фильтр, поиск и подсчёты.',
    'features.cellsTitle': 'Ячейки как они есть',
    'features.cellsTagline':
      'NULL — не пустая строка, и выглядит иначе.',
    'features.cellsP1':
      'NULL, пустой текст, числа, логические и бинарные значения выглядят по-разному; тип указан в заголовке. Управляющие символы видны, длинные значения обрезаются только на экране.',
    'features.cellsP2':
      'Закрепляйте колонки слева, скрывайте, переставляйте, подгоняйте ширину. Список колонок найдёт одну из 500 по имени. Раскладка запоминается для каждой таблицы.',
    'features.cellsKeys':
      '{{kbd:Cmd/Ctrl+K}} {{kbd:Cmd/Ctrl+C}} список колонок',
    'features.cellsWin': 'результат 1 · 5 строк',
    'features.cellsEmpty': '(пусто)',
    'features.sortTitle': 'Сортировка, фильтр, поиск',
    'features.sortTagline': 'Не запуская запрос заново.',
    'features.sortP1':
      'Таблица открывается в табличном режиме: условия по колонкам и {{code:ORDER BY}} выполняются на сервере со связанными параметрами. Любой другой результат фильтруется и сортируется прямо в хранилище бэкенда.',
    'features.sortP2':
      'Ищите в результате текст, слово целиком или регулярное выражение, по всем колонкам или одной. Первые совпадения появляются сразу, {{kbd:F3}} переходит к следующему.',
    'features.sortKeys':
      '{{kbd:Cmd/Ctrl+F}} в таблице · {{kbd:Cmd/Ctrl+G}} к строке · {{kbd:Alt+↓}} следующее другое значение',
    'features.sortFind': 'Поиск',
    'features.sortHits': '3 из 12 совпадений · колонка id',
    'features.figTitle': 'Итоги выделения',
    'features.figTagline': 'Количество, сумма, среднее, минимум, максимум. Точно.',
    'features.figP1':
      'Выделите ячейки, и строка состояния покажет итоги, посчитанные в бэкенде в десятичной арифметике: сумма {{code:NUMERIC(38,10)}} верна до последней цифры. Для дат — диапазон, для текста — длины. Клик копирует число.',
    'features.figP2':
      '«Сводка по колонке» добавляет десять самых частых значений.',
    'features.figKeys':
      '{{kbd:Cmd/Ctrl+K}} {{kbd:Cmd/Ctrl+A}} сводка по колонке',
    'features.figRows': '4 строки',
    'features.figStats':
      'Кол-во 3 · Сумма 5 571,55 · Средн. 1 857,18 · Мин 1 650,00 · Макс 2 117,45',
    'features.mValTitle': 'Панель значения',
    'features.mValDesc':
      'Полное значение ячейки под курсором: длинный текст, отформатированные JSON и XML без потери точности чисел, бинарные данные в hex или картинкой, метки времени в UTC.',
    'features.mRowGlyph': 'строка',
    'features.mRowTitle': 'Строка как форма',
    'features.mRowDesc':
      'Каждая колонка отдельной строкой рядом с таблицей с фильтром по имени. Несколько выделенных строк отображаются рядом с подсветкой отличий.',
    'features.mPinGlyph': 'закрепить',
    'features.mPinTitle': 'Закреплённые вкладки результатов',
    'features.mPinDesc':
      'Закрепите результат, чтобы следующий запуск его не стёр, вынесите в отдельную вкладку и сравните два результата по ключу или позиции.',
    'features.mChartTitle': 'График',
    'features.mChartDesc':
      'Линии по времени, столбцы, точечные диаграммы, подобранные по типам колонок. Масштаб, подсказка, легенда, экспорт в SVG.',
    'features.mCopyTitle': 'Копировать как',
    'features.mCopyDesc':
      'TSV, CSV, JSON, Markdown, HTML, {{code:INSERT}}, {{code:IN (…)}}, {{code:WHERE}}. Формируется бэкендом с литералами выбранной СУБД.',
    'features.mExpTitle': 'Экспорт',
    'features.mExpDesc':
      'CSV, TSV, JSON, NDJSON, {{code:INSERT}}, Markdown, HTML, Excel, при желании gzip. Задача с прогрессом и возможностью остановки.',
    'features.changeEyebrow': 'глава 3 · менять',
    'features.changeHeading': 'Увидеть запрос до запуска.',
    'features.changeLead':
      'Всё, что изменяет данные, сначала собирается, показывается в виде SQL и записывается в одной транзакции. Окно не шлёт собственный SQL: его строит бэкенд со связанными параметрами.',
    'features.editTitle': 'Редактирование данных',
    'features.editTagline': 'Ячейки, строки, блоки из табличного редактора.',
    'features.editP1':
      'Меняйте ячейки по {{kbd:F2}} или двойному клику, с NULL и значением по умолчанию под рукой. Добавление и дублирование строк, пометка на удаление, вставка блока и заполнение вниз.',
    'features.editP2':
      'Всё записывается вместе: сначала удаления, затем правки, потом вставки. Каждая команда должна затронуть ровно одну строку, иначе всё откатывается. Изменённая кем-то строка не перезаписывается.',
    'features.editKeys':
      '{{kbd:Cmd/Ctrl+S}} записать · {{kbd:Cmd/Ctrl+Shift+I}} новая строка · {{kbd:Cmd/Ctrl+D}} заполнить вниз',
    'features.editWin': 'products · 3 изменения',
    'features.structTitle': 'Редактирование структуры',
    'features.structTagline': 'Колонки, индексы, ключи и проверки в форме.',
    'features.structP1':
      'Команды показываются до запуска с пометкой шагов, способных потерять данные. Где СУБД позволяет, они выполняются в одной транзакции.',
    'features.structP2':
      'Новая таблица, дубликат, очистка, удаление. Определение представления или процедуры открывается как запрос на его замену.',
    'features.structWin': 'products · структура',
    'features.structWarn2': 'может обрезать значения длиннее 40 символов',
    'features.structWarn3': 'удаляет колонку вместе с данными',
    'features.mImpTitle': 'Импорт файла',
    'features.mImpDesc':
      'Потоковое чтение в любой распространённой кодировке. Предпросмотр, сопоставление по именам и {{code:CREATE TABLE}}; всё или ничего либо блоками с файлом ошибок.',
    'features.mTransferTitle': 'Копирование таблиц',
    'features.mTransferDesc':
      'Из одного подключения в другое, в том числе между разными СУБД, потоком. Типы сопоставляются, потери называются, таблицы переносятся в порядке внешних ключей.',
    'features.mTestTitle': 'Тестовые данные',
    'features.mTestDesc':
      'Генератор на колонку, подобранный по типу, ключу и имени. Одно зерно даёт одинаковые строки; уникальность и внешние ключи соблюдаются.',
    'features.mTxTitle': 'Транзакции',
    'features.mTxDesc':
      'Отдельная сессия на вкладку, auto-commit или ручной режим. Состояние приходит от сервера без догадок, а закрытие вкладки с открытой транзакцией спрашивает подтверждение.',
    'features.underEyebrow': 'глава 4 · понимать',
    'features.underHeading': 'Что внутри и как оно связано.',
    'features.underLead':
      'Дерево схемы, подробности по каждому объекту, переходы по связям, диаграмма, сравнение и план запроса.',
    'features.fkTitle': 'Переходы по внешним ключам',
    'features.fkTagline':
      'От заказа к его клиенту — и обратно ко всем его заказам.',
    'features.fkP1':
      '{{kbd:F4}} открывает связанную строку: в текущей вкладке, в новой или в быстром предпросмотре. {{kbd:Alt+F7}} показывает таблицы, ссылающиеся на строку, с количеством записей. Поддержка нескольких строк, составных ключей и истории назад/вперёд.',
    'features.fkP2':
      'Там, где в базе связь не объявлена, вы добавляете собственную.',
    'features.fkKeys':
      '{{kbd:F4}} перейти · {{kbd:Shift+F4}} посмотреть · {{kbd:Alt+←/→}} назад, вперёд',
    'features.fkRefBy': 'Ссылаются',
    'features.planTitle': 'План выполнения',
    'features.planTagline': 'Одна древовидная таблица для любой СУБД.',
    'features.planP1':
      'Что бы ни возвращала база (JSON, XML, текстовое дерево), всё приводится к единой модели: расчётные и фактические строки, собственное и общее время, стоимость. Подсказки отмечают узкие места.',
    'features.planP2':
      '«С выполнением» действительно запускает запрос: внутри откатываемой транзакции и только после проверки защиты подключения.',
    'features.planKeys': '{{kbd:Cmd/Ctrl+K}} {{kbd:Cmd/Ctrl+X}} план',
    'features.cmpTitle': 'Сравнение двух схем',
    'features.cmpTagline': 'Что есть только здесь, только там или отличается.',
    'features.cmpP1':
      'Две схемы либо схема и сохранённый снимок. Определения стоят рядом, а предложенный скрипт миграции открывается во вкладке.',
    'features.cmpP2':
      'Приложение никогда не запускает этот скрипт само. Каждый шаг с риском потери данных закомментирован и отмечен.',
    'features.cmpWin': 'staging → продакшен',
    'features.cmpDanger': '-- ОПАСНО: удаляет колонку и её данные',
    'features.cmpBar': '6 отличий в 4 таблицах',
    'features.mTreeGlyph': 'дерево',
    'features.mTreeTitle': 'Дерево схемы',
    'features.mTreeDesc':
      'Схемы, таблицы, представления и процедуры активного подключения с фильтром и действиями на каждом узле. Имена экранируются по правилам СУБД.',
    'features.mDdlTitle': 'Сведения об объекте',
    'features.mDdlDesc':
      'Колонки, индексы, ограничения, связи, привилегии, статистика и DDL для чтения, копирования или открытия во вкладке.',
    'features.mErTitle': 'ER-диаграмма',
    'features.mErDesc':
      'Схема или таблица с соседями, раскладывается автоматически. Экспорт в SVG, Mermaid или DBML.',
    'features.mSearchTitle': 'Поиск на сервере',
    'features.mSearchDesc':
      'Где встречается текст? В строках всех таблиц с ограничениями и в определениях представлений, процедур, триггеров, проверок и значений по умолчанию.',
    'features.opEyebrow': 'глава 5 · управлять',
    'features.opHeading': 'Сервер, а не только его таблицы.',
    'features.opLead':
      'Кто подключён, кому что разрешено и резервная копия перед изменениями.',
    'features.monTitle': 'Монитор сервера',
    'features.monTagline': 'Сессии, текущие запросы, кто кого блокирует.',
    'features.monP1':
      'Обновляется по таймеру. Отмена запроса или завершение сессии после подтверждения. Чужие запросы только отображаются: они никогда не попадают в историю или лог.',
    'features.monWin': 'shop-live · монитор',
    'features.monSec': 'секунды',
    'features.monBlocked': 'блокирован',
    'features.monSessions': '4 сессии',
    'features.monState': '1 активна · 2 в ожидании',
    'features.monCancel': 'Отменить запрос …',
    'features.rightsTitle': 'Пользователи и права',
    'features.rightsTagline': 'Кому что можно и через какую роль.',
    'features.rightsP1':
      'Пользователи, роли и членства, матрица таблицы × права. Изменения собираются и показываются как SQL с отметкой опасных шагов и запускаются после вопроса.',
    'features.rightsP2':
      'Пароль никогда не показывается: ни в предпросмотре, ни в истории, ни в логе. PostgreSQL получает SCRAM-верификатор вместо открытого пароля.',
    'features.rightsWin': 'shop · права «report»',
    'features.rightsTable': 'таблица',
    'features.rightsVia': '✓ через readers',
    'features.rightsNew': '✓ новое',
    'features.mBackupTitle': 'Резервное копирование и восстановление',
    'features.mBackupDesc':
      'Родными утилитами СУБД, найденными на машине и запускаемыми без оболочки; пароль никогда не передаётся аргументом. Файл SQLite просто копируется; простой SQL-экспорт работает без утилит.',
    'features.mProtGlyph': 'свободно · спрашивать · только чтение',
    'features.mProtTitle': 'Защита',
    'features.mProtDesc':
      'Уровень для каждого подключения. Запросы классифицируются в бэкенде как чтение, запись, DDL или опасные — и там же инициируется подтверждение.',
    'features.mAiTitle': 'Управление ИИ',
    'features.mAiDesc':
      'По умолчанию выключено. Ассистент читает структуру, выполняет читающие запросы и предлагает остальное. {{a:ai.html|Как это работает}}',
    'features.appEyebrow': 'глава 6 · приложение',
    'features.appHeading': 'Настройте под себя.',
    'features.appLead':
      'Сочетания клавиш, цвета, язык и раскладка сохраняются между перезапусками.',
    'features.mPalTitle': 'Палитра команд',
    'features.mPalDesc':
      'Каждая функция — именованное действие. Палитра находит его, а меню показывает рядом актуальную клавишу.',
    'features.mKeysTitle': 'Ваши сочетания клавиш',
    'features.mKeysDesc':
      'Раскладка для каждой системы и редактор своих клавиш, включая аккорды. {{a:keyboard.html|По умолчанию}}',
    'features.mSchemesGlyph': '17 + свои',
    'features.mSchemesTitle': 'Цветовые схемы',
    'features.mSchemesDesc':
      'Фиксированная или по теме системы. Живой редактор каждого цвета с подсказками контрастности, импорт и экспорт.',
    'features.mLangTitle': 'Шесть языков',
    'features.mLangDesc':
      'Английский, немецкий, французский, испанский, польский и русский — определяются по системе или переключаются на лету.',
    'features.mSettingsTitle': 'Настройки',
    'features.mSettingsDesc':
      'Один диалог с поиском, сбросом любого параметра, экспортом и импортом.',
    'features.mMenuGlyph': 'меню',
    'features.mMenuTitle': 'Меню',
    'features.mMenuDesc':
      'Нативная строка меню в macOS, рисуемая окном в других системах, и контекстные меню — все из одного набора действий.',

    // databases.html
    'db.heroEyebrow': 'к …',
    'db.heroTitle': 'Ваши базы данных — как они есть.',
    'db.heroLead':
      'Серверы по родному протоколу или по HTTP, две файловые базы и три родственные PostgreSQL СУБД, которые приложение узнаёт само. Каждый диалект сохраняет свои правила: кавычки, разделители скриптов, планы, транзакции.',
    'db.kindsEyebrow': 'девятнадцать видов баз данных',
    'db.kindsHeading': 'На каких диалектах говорит.',
    'db.pgDesc':
      'Dollar-quoting в скриптах, {{code:EXPLAIN}} в JSON, серверные сессии только для чтения, роли со SCRAM.',
    'db.mysqlDesc':
      '{{code:DELIMITER}} в скриптах, обратные кавычки для имён, пользователи с хостами. Один драйвер для MySQL и MariaDB.',
    'db.mariaDesc':
      'Определяется по ответу сервера. Её собственные утилиты ({{code:mariadb-dump}}, {{code:mariadb}}) тоже находятся автоматически.',
    'db.mssqlDesc':
      '{{code:GO}} разделяет пакеты, имена в квадратных скобках, планы в XML, логины и пользователи.',
    'db.mssqlTag': 'простой SQL-экспорт',
    'db.sqliteDesc':
      'Файл на диске. И учебная база в памяти с первого запуска, чтобы всё попробовать без сервера.',
    'db.sqliteTag': 'копия файла',
    'db.pgRelDesc':
      'Говорят по протоколу PostgreSQL. Приложение узнаёт, кто ответил, и подстраивает отмену, статус транзакции и каталог.',
    'db.pgRelTag': 'подключать как PostgreSQL',
    'db.oracleDesc':
      'Драйвер на чистом Rust: Instant Client не нужен. Блоки PL/SQL заканчиваются строкой с {{code:/}}, даты связываются как даты. Запуск, обзор, сведения с DDL, правка строк, поиск.',
    'db.notYetTag': 'планы, монитор, права: пока нет',
    'db.chDesc':
      'Через HTTP-интерфейс, для чтения и анализа: запуск, отмена, обзор, фильтр, поиск. Нет транзакций и уникальных ключей, поэтому строки в таблице не редактируются.',
    'db.readAnalyseTag': 'чтение и анализ',
    'db.duckDesc':
      'Встроена. Файл или {{code::memory:}}, и {{code:SELECT * FROM \'sales.parquet\'}} работает сразу. Ничего не скачивается: расширения не загружаются сами.',
    'db.trinoDesc':
      'По HTTP, один профиль на каталог: запуск, отмена, обзор, фильтр, поиск. Драйвер сам удерживает сессию в режиме чтения; значения становятся проверенными литералами, так как протокол не связывает параметры.',
    'db.libsqlDesc':
      'Диалект SQLite за сервером: всё, что работает для файла SQLite, кроме копирования файла как бэкапа. Открытую транзакцию поддерживает heartbeat.',
    'db.libsqlTag': 'токен поверх TLS',
    'db.d1Desc':
      'Через REST API Cloudflare с API-токеном: запуск и чтение в диалекте SQLite. Один запрос на команду, поэтому нет транзакций и правки строк.',
    'db.d1Tag': 'пока не проверялся с Cloudflare',
    'db.fbDesc':
      'Драйвер на чистом Rust. Запуск, отмена, обзор, детали, правка строк, поиск; значения {{code:NUMERIC}} сохраняют каждую цифру, {{code:SET TERM}} делит скрипты.',
    'db.bqDesc':
      'Через REST API Google с ключом сервисного аккаунта: запуск, отмена, обзор датасетов, фильтр, поиск. Помните о стоимости: просмотр таблицы читает таблицу.',
    'db.bqTag': 'проверен только на эмуляторе',
    'db.sfDesc':
      'Через SQL API с программным токеном доступа или парой ключей: запуск, отмена, обзор, фильтр, поиск с хранилищем и ролью по умолчанию.',
    'db.sfTag': 'пока не проверялся на реальном аккаунте',
    'db.db2Desc':
      'Db2 для Linux, UNIX и Windows с драйвером на чистом Rust: клиент IBM не нужен. Запуск, отмена, обзор, фильтр, поиск; каждый запрос фиксируется сразу.',
    'db.db2Tag': 'ещё ни разу не запускался с сервером',
    'db.kindsNote':
      'Драйверы тестируются на реальных серверах в контейнерах; SQLite и DuckDB работают внутри тестов. Исключения указаны на карточках: Cloudflare D1, Snowflake и Db2 написаны по документации, BigQuery проверялся на эмуляторе.',
    'db.connectEyebrow': 'профиль',
    'db.connectHeading': 'Подключение.',
    'db.connectLead':
      'Подключение — это профиль: куда, под кем и как защищено. Профили лежат в папках, помечают вкладки цветом и никогда не содержат секретов.',
    'db.keychainTitle': 'Пароли в хранилище ключей',
    'db.keychainTagline': 'Не в файле. Не в экспорте.',
    'db.keychainP':
      'После успешного входа пароль уходит в системное хранилище: Связка ключей в macOS, Диспетчер учётных данных в Windows, Secret Service в Linux. Файл профилей может открыть кто угодно, ничего тайного там нет.',
    'db.keychainComment': '// пароля здесь нет никогда',
    'db.sshTitle': 'SSH-туннель',
    'db.sshTagline':
      'Для баз, которые не торчат в интернет. А большинство — именно такие.',
    'db.sshP':
      'Вход через SSH-агент, ключ или пароль. Ключ хоста проверяется по {{code:known_hosts}}: незнакомый просит подтвердить отпечаток, изменившийся отклоняется. {{code:~/.ssh/config}} читается для имён хостов и пользователей, и ничего из него не выполняется.',
    'db.sshWin': 'shop-live · туннель',
    'db.sshComment': '# вы → бастион → база данных',
    'db.tlsTitle': 'TLS так, как требует ваш сервер',
    'db.tlsTagline': 'От «выкл.» до «проверять всё».',
    'db.tlsP':
      'Выберите режим для подключения, укажите свой центр сертификации и клиентский сертификат, если сервер его требует. Те же настройки передаются утилитам бэкапа, чтобы дамп шёл так же защищённо, как сессия.',
    'db.tlsMode': 'проверять сертификат и имя хоста',
    'db.tlsConnected': 'подключено',
    'db.tlsStatus':
      'PostgreSQL · сертификат и имя хоста проверены · через bastion.example.com',
    'db.mUrlTitle': 'Из URL',
    'db.mUrlDesc':
      'Вставьте URL подключения — профиль заполнится сам. Пароль из URL уходит в системное хранилище, а не в профиль.',
    'db.mToolsTitle': 'Из других инструментов',
    'db.mToolsDesc':
      'Читает подключения DBeaver и DataGrip, а также {{code:.pgpass}}, {{code:pg_service.conf}}, {{code:.my.cnf}} и переменные окружения.',
    'db.mExportGlyph': 'экспорт',
    'db.mExportTitle': 'Возьмите с собой',
    'db.mExportDesc':
      'Экспортируйте профили в файл и импортируйте на другой машине. Без паролей.',
    'db.protEyebrow': 'случайную ошибку',
    'db.protHeading': 'Защита продакшена.',
    'db.protLead':
      'У каждого подключения свой уровень. Бэкенд классифицирует каждый запрос как чтение, запись, DDL или опасный и принимает решение; окно только показывает вопрос.',
    'db.lvFreeGlyph': 'свободно',
    'db.lvFreeTitle': 'Свободно',
    'db.lvFreeDesc':
      'Спрашивает только перед опасным: {{code:DELETE}} или {{code:UPDATE}} без {{code:WHERE}}, {{code:DROP}}, {{code:TRUNCATE}}.',
    'db.lvAskGlyph': 'спрашивать',
    'db.lvAskTitle': 'Спрашивать',
    'db.lvAskDesc':
      'Всё, кроме чтения, сначала спрашивает. Для опасных команд нужно ввести имя подключения.',
    'db.lvRoGlyph': 'только чтение',
    'db.lvRoTitle': 'Только чтение',
    'db.lvRoDesc':
      'Выполняется только чтение. Правка, импорт, копирование внутрь и восстановление блокируются в бэкенде.',
    'db.protNote':
      'Та же проверка защищает всё пишущее: редактор, таблицу, правку структуры, импорт, копирование таблиц, тестовые данные, права и завершение сессий.',
    'db.diffEyebrow': 'диалект',
    'db.diffHeading': 'Чем отличаются СУБД и как с этим работает клиент.',
    'db.rowSplit': 'Скрипты делятся по',
    'db.t1SplitPg': '{{code:;}}, с dollar-quoting',
    'db.t1SplitMysql': '{{code:;}} и {{code:DELIMITER}}',
    'db.t1SplitMssql': '{{code:;}} и {{code:GO}}',
    'db.rowQuote': 'Имена экранируются как',
    'db.rowParams': 'Параметры',
    'db.t1Params':
      '{{code::name}}, {{code:${name}}}, {{code:?}}, {{code:$1}}: активные формы задаются для подключения; драйвер связывает значения',
    'db.rowAiRo': 'Только чтение для ассистента',
    'db.t1RoPg': 'транзакция только для чтения на сервере',
    'db.t1RoMysql': 'сессия только для чтения на сервере',
    'db.t1RoMssql': 'транзакция, которая откатывается',
    'db.rowBackup': 'Копия и восстановление',
    'db.t1BkMysql': 'mysqldump или mariadb-dump, mysql',
    'db.t1BkMssql': 'простой SQL-экспорт',
    'db.t1BkSqlite': 'копия файла',
    'db.rowNoTools': 'Без утилит',
    'db.t1NoTools': 'простой SQL-экспорт силами приложения и его восстановление',
    'db.t2SplitOracle': '{{code:;}}, блоки PL/SQL по строке с {{code:/}}',
    'db.t2SplitCh': '{{code:;}}, с обратным слешем',
    'db.t2SplitDuck': '{{code:;}}, с dollar-quoting',
    'db.rowBind': 'Значения связываются как',
    'db.t2BindOracle': '{{code::1}}, дата как дата',
    'db.t2RoOracle': 'транзакция, которая откатывается',
    'db.t2RoCh': '{{code:readonly = 1}} в сессии сервера',
    'db.t2RoDuck': 'только структура: запрос там смог бы прочесть любой файл',
    'db.rowTx': 'Транзакции',
    'db.t2TxOracle': 'auto-commit в приложении или вручную',
    'db.t2TxCh': 'нет',
    'db.t2TxDuck': 'да, одна база общая для всех вкладок профиля',
    'db.rowMissing': 'Пока нет',
    'db.t2MissOracle': 'план, монитор, права, правка структуры, бэкап',
    'db.t2MissCh': 'правка строк, импорт, копирование таблиц, план, монитор, права',
    'db.t2MissDuck': 'план, правка структуры',
    'db.diffNote':
      'Планы, сведения об объектах, DDL, ER-диаграмма, сравнение схем, монитор и права читают каталог каждой БД со связанными параметрами. То, чего СУБД пока не поддерживает, скрывается для её подключений, а не падает с ошибкой.',

    // ai.html
    'ai.heroEyebrow': 'чтение для ассистента',
    'ai.heroTitle': 'Ваш ИИ спрашивает. Вы решаете, что запускать.',
    'ai.heroLead':
      'Через {{a:https://modelcontextprotocol.io|Model Context Protocol}} ассистент вроде Claude Code обращается к запущенному приложению: читает структуру, запускает читающие запросы в пределах лимитов и предлагает всё остальное. {{b:По умолчанию выключено.}}',
    'ai.chatMsg1': 'Отчёт по заказам тормозит. Почему?',
    'ai.chatTool1': 'orders: 6 колонок, 1 индекс',
    'ai.chatTool2': 'Seq Scan on orders, 48 112 строк',
    'ai.chatMsg2':
      'Отчёт фильтрует по {{mono:placed_at}}, а индекса по этому полю нет. Я предложил создать его: вы увидите запрос в приложении, и он выполнится только после нажатия «Выполнить».',
    'ai.levelsEyebrow': 'подключение WHEN …',
    'ai.levelsHeading': 'Четыре уровня для каждого подключения.',
    'ai.levelsLead':
      'Что разрешено ассистенту, решает бэкенд отдельно для каждого подключения. Ассистент никогда не открывает подключения сам — он работает только с открытыми вами.',
    'ai.lv1Glyph': 'выкл.',
    'ai.lv1Title': 'Выключено',
    'ai.lv1Desc':
      'Ничего. Подключение даже не упоминается. Это значение по умолчанию, и оно сохраняется для всех защищённых подключений, пока вы не измените его.',
    'ai.lv2Glyph': 'структура',
    'ai.lv2Title': 'Только структура',
    'ai.lv2Desc':
      'Схемы, таблицы, колонки, ключи, DDL. Ни один запрос ассистента не запускается, даже план: его оценки опираются на данные.',
    'ai.lv3Glyph': 'чтение',
    'ai.lv3Title': 'Читающие запросы',
    'ai.lv3Desc':
      'Один читающий запрос на вызов, в серверной сессии только для чтения, не дольше 30 секунд и в пределах лимитов ниже.',
    'ai.lv4Glyph': 'предлагать',
    'ai.lv4Title': 'Запись как предложение',
    'ai.lv4Desc':
      'Ассистент может предлагать пишущие запросы. Каждый показывается вам и запускается только по вашему клику. Подключение «только чтение» не пишет никогда, даже так.',
    'ai.toolsHeading': 'Восемь инструментов.',
    'ai.colTool': 'Инструмент',
    'ai.colNeeds': 'Требует',
    'ai.colDoes': 'Что делает',
    'ai.needStructure': 'структура',
    'ai.needRead': 'чтение',
    'ai.needReadPropose': 'чтение / предлагать',
    'ai.t1Desc': 'Версия и лимиты',
    'ai.t2Desc':
      'ID, имя, тип, открыто ли, уровень. Без хоста, пользователя и пароля',
    'ai.t3Desc': 'Схемы или объекты одной схемы',
    'ai.t4Desc': 'Колонки, ключи, связи, DDL',
    'ai.t5Desc': '{{b:Один}} читающий запрос с ограничениями',
    'ai.t6Desc': 'Расчётный план без выполнения',
    'ai.t7Desc': 'Текст в новой вкладке. Ничего не запускается',
    'ai.t8Desc': 'Предложение для вас. Запускается только после вашего клика',
    'ai.readingEyebrow': 'дважды',
    'ai.readingHeading': 'Что означает «чтение».',
    'ai.readingLead':
      'Два замка, а не один. Запрос должен пройти ту же классификацию как читающий, что защищает продакшен. Плюс он выполняется в отдельной сессии, которой сам {{b:сервер}} разрешает только читать.',
    'ai.r1Title': 'Транзакции только для чтения',
    'ai.r1Desc':
      '{{code:default_transaction_read_only}} в сессии ассистента.',
    'ai.r2Title': 'Сессия только для чтения',
    'ai.r2Desc': '{{code:SET SESSION TRANSACTION READ ONLY}}.',
    'ai.r3Desc': 'Прагма включается на время вызова и затем снимается.',
    'ai.r4Title': 'Откат транзакции',
    'ai.r4Desc':
      'У них нет такого переключателя сессии: запрос выполняется в транзакции, которая откатывается.',
    'ai.r5Desc':
      'Задаётся в сессии сервера без возможности отмены. Внешние табличные функции ({{code:url}}, {{code:file}}, {{code:remote}}) чтением не считаются.',
    'ai.r6Title': 'Только структура',
    'ai.r6Desc':
      'Запрос там может прочесть любой файл компьютера, поэтому для ассистента запросы не запускаются.',
    'ai.r7Glyph': 'один запрос',
    'ai.r7Title': 'Без управления сессией',
    'ai.r7Desc':
      '{{code:BEGIN}}, {{code:COMMIT}}, {{code:USE}}, {{code:SET}} и им подобные не считаются чтением.',
    'ai.r8Title': 'Лимит времени',
    'ai.r8Desc': 'Вызов завершается не позже чем через тридцать секунд.',
    'ai.limitsHeading': 'Что может уйти наружу.',
    'ai.limitsLead':
      'Всё, что читает ассистент, уходит ассистенту и его провайдеру. Поэтому ответ ограничен, а каждый вызов на виду.',
    'ai.stat1': 'строк на ответ по умолчанию, максимум 1 000',
    'ai.stat2': 'символов на ответ по умолчанию',
    'ai.stat3': 'символов на значение, далее обрезка с пометкой',
    'ai.stat4': 'токен между помощником ассистента и приложением',
    'ai.faq1Q': 'Скрытые колонки',
    'ai.faq1P1':
      'Колонки, чьё {{b:имя}} содержит {{code:password}}, {{code:passwd}}, {{code:pwd}}, {{code:secret}}, {{code:token}}, {{code:api_key}}, {{code:private_key}}, {{code:credential}} или ваш собственный шаблон, возвращаются как {{code:[hidden]}}.',
    'ai.faq1P2':
      'Это фильтр по именам, и он честно об этом говорит: псевдоним ({{code:SELECT password AS x}}) или выражение обойдут его. Для полной гарантии дайте подключению уровень «только структура» или выделите ассистенту отдельного пользователя БД без прав на эти колонки.',
    'ai.faq2Q': 'Предложения',
    'ai.faq2P1':
      '{{code:propose_query}} показывает запрос, подключение и причину от ассистента обычным текстом. «Выполнить» открывает вкладку и запускает запрос, как если бы вы набрали его сами: с защитой подключения и записью в историю. Ассистент узнаёт только, согласились ли вы, сколько строк затронуто или начало текста ошибки.',
    'ai.faq2P2':
      'На каждое предложение открывается отдельный диалог, кнопка «Выполнить» на мгновение заблокирована от случайного клика, а через пять минут предложение устаревает. Запросы с невидимыми или меняющими направление символами отклоняются: выполняется ровно то, что вы читаете.',
    'ai.faq3Q': 'На виду каждый вызов',
    'ai.faq3P1':
      'Пока ассистент подключён, в строке состояния горит «ИИ подключён». В диалоге ведётся журнал всех вызовов в памяти: инструмент, подключение, запрос, строки, итог. «Отключить» разрывает связь со всеми ассистентами; выключение управления закрывает порт и удаляет файл с токеном.',
    'ai.faq4Q': 'Данные — не инструкции',
    'ai.faq4P1':
      'Текст из базы (значения, имена, комментарии) может притворяться инструкцией для ассистента. Приложение не исполняет ничего из данных и явно помечает их для ассистента как данные. Соблюдает ли это ассистент — зависит не от приложения, поэтому любая запись требует вашего клика по читаемому SQL.',
    'ai.faq5Q': 'Ошибки',
    'ai.faq5P1':
      'Если запрос со скрытым шаблоном падает, ассистент узнаёт только о самом факте ошибки: текст ошибки способен цитировать значения.',
    'ai.setupHeading': 'Настройка в четыре шага.',
    'ai.step1': '{{b:1.}} Меню {{b:Схема → Управление ИИ (MCP) …}}, включите.',
    'ai.step2': '{{b:2.}} Выберите для каждого подключения права ассистента.',
    'ai.step3':
      '{{b:3.}} «Скопировать команду для Claude Code» и выполните её в терминале, либо скопируйте запись для конфига другого ассистента.',
    'ai.step4':
      '{{b:4.}} «Проверить подключение» запускает помощник так же, как ассистент, и опрашивает приложение через него.',
    'ai.setupNote1':
      'Помощник {{code:schema-commander-mcp}} идёт рядом с приложением. Он говорит по MCP через stdio, не знает ни одной базы и ничего не сохраняет.',
    'ai.codeComment1': '# в терминале',
    'ai.codeComment2': '# как общаются части',
    'ai.setupNote2':
      'Приложение слушает только пока управление включено, только на {{code:127.0.0.1}}, на случайном порту. Порт и токен лежат в файле, доступном для чтения лишь вашему пользователю.',
    'ai.ctaTechNotes': 'Технические заметки',

    // keyboard.html
    'kb.heroEyebrow': 'клавиши',
    'kb.heroTitle': 'Руки на клавиатуре.',
    'kb.heroLead':
      'Каждая функция приложения — это действие. У действия есть название, место в меню, строка в палитре команд ({{kbd:Cmd/Ctrl+Shift+P}}) и настраиваемое сочетание клавиш.',
    'kb.shortcutsEyebrow': 'сочетания по системам',
    'kb.shortcutsHeading': 'По умолчанию.',
    'kb.shortcutsLead':
      'Два нажатия подряд — это аккорд: {{kbd:⌘K}} {{kbd:⌘X}} значит нажать одно, затем другое. Любое сочетание меняется в редакторе клавиш, {{kbd:Cmd/Ctrl+K}} {{kbd:Cmd/Ctrl+S}}. Клавиши самого редактора (копировать, вставить, отменить, поиск) остаются за редактором.',
    'kb.filterPlaceholder': 'Фильтр … например, «план» или «результат»',
    'kb.filterAria': 'Фильтровать сочетания клавиш',
    'kb.colAction': 'Действие',
    'kb.none':
      'Ни одно сочетание не подошло. Возможно, действие не имеет клавиши по умолчанию: посмотрите в палитре команд.',
    'kb.note':
      'Действия без сочетания по умолчанию не перечислены. Все они есть в палитре команд и в меню.',
    'kb.widgetsEyebrow': 'фокус',
    'kb.widgetsHeading': 'Где действует клавиша.',
    'kb.widgetsLead':
      'Сочетание не сработает в неподходящем месте: обычные клавиши при наборе не вызывают действий, а у таблицы свои клавиши.',
    'kb.w1Glyph': 'редактор',
    'kb.w1Title': 'В SQL-редакторе',
    'kb.w1Desc':
      'Копировать, вырезать, вставить, выделить всё, отменить, найти ({{kbd:Cmd/Ctrl+F}}, {{kbd:F3}}) и автодополнение ({{kbd:Ctrl+Space}}) принадлежат редактору. Обычные клавиши и символы AltGr всегда вводятся как текст.',
    'kb.w2Glyph': 'таблица',
    'kb.w2Title': 'В результате',
    'kb.w2Desc':
      'Стрелки, {{kbd:Shift}} + стрелки для диапазона, {{kbd:Cmd/Ctrl+F}} ищет в результате (не в редакторе), {{kbd:F2}} правит ячейку, {{kbd:F4}} переходит по внешнему ключу.',
    'kb.w3Glyph': 'дерево · меню · диалог',
    'kb.w3Title': 'В списках, меню и диалогах',
    'kb.w3Desc':
      'Деревья, меню, списки и разделители следуют практикам ARIA: стрелки, {{kbd:Home}}, {{kbd:End}}, ввод для поиска, {{kbd:Esc}} закрывает.',
    'kb.faqEyebrow': 'вопросы',
    'kb.faqHeading': 'Частые вопросы.',
    'kb.faq1Q': 'Где хранятся мои пароли?',
    'kb.faq1P':
      'В системном хранилище ключей (Связка ключей в macOS, Диспетчер учётных данных в Windows, Secret Service в Linux) или нигде: подключение может спрашивать пароль каждый раз. Файл профилей никогда не хранит секретов, как и его экспорт.',
    'kb.faq2Q': 'Приложение куда-нибудь что-нибудь отправляет?',
    'kb.faq2P':
      'Нет. Нет аккаунтов, телеметрии и проверки обновлений. Приложение связывается только с базами, к которым вы его подключаете, и с SSH-сервером, если настроен туннель. Управление ИИ выключено, пока вы его не включите, и слушает только этот компьютер.',
    'kb.faq3Q': 'Что будет с текстом при сбое приложения?',
    'kb.faq3P':
      'Каждая вкладка сохраняется сразу после набора. После перезапуска или сбоя вкладки возвращаются вместе с текстом, подключением и позицией курсора. Поэтому нигде нет вопроса «сохранить?». Вкладка с файлом {{code:.sql}} сохраняется в него по {{kbd:Cmd/Ctrl+S}} с сохранением кодировки.',
    'kb.faq4Q': 'Могу ли я случайно сломать продакшен?',
    'kb.faq4P':
      'Гораздо сложнее. Назначьте подключению уровень защиты: «спрашивать» просит подтверждения перед всем, кроме чтения, а «только чтение» не пускает ничего другого. Классификация идёт в бэкенде, а не в окне. Правка данных, импорт, копирование таблиц и смена структуры проходят ту же проверку.',
    'kb.faq5Q': 'Насколько большим может быть результат?',
    'kb.faq5P':
      'Результаты держит бэкенд — сначала в памяти, а сверх настраиваемого лимита в файле. Таблица запрашивает только видимые на экране строки. Сортировка, фильтр, поиск и подсчёт выделения работают по сохранённому результату без повторного запуска.',
    'kb.faq6Q': 'Почему Windows предупреждает при открытии?',
    'kb.faq6P':
      'Приложение для macOS подписано сертификатом Apple Developer ID и нотаризовано Apple, поэтому открывается как любое другое приложение. Установщики для Windows пока не подписаны, поэтому SmartScreen не знает издателя: нажмите «Подробнее» и «Выполнить в любом случае». Исходный код каждого релиза — в теге на GitHub, а пакеты собирает публичный workflow.',
    'kb.faq7Q': 'На чём оно написано?',
    'kb.faq7P':
      'Tauri 2 с бэкендом на Rust и окном на Angular. SQL-редактор — {{a:https://krocon.de/products/editlicious/|editlicious}}, таблицы — {{a:https://gui.expert|GuiExpert Table}}. Каждый пакет содержит лицензии всех компонентов; их показывает Справка → О программе.',
  };

  KEYMAP_GROUPS.en = {
    Query: 'Query',
    View: 'View',
    Navigation: 'Navigation',
    File: 'File',
    Connection: 'Connection',
    Schema: 'Schema',
    Tabs: 'Tabs',
    Help: 'Help',
  };

  KEYMAP_GROUPS.de = {
    Query: 'Abfrage',
    View: 'Ansicht',
    Navigation: 'Navigation',
    File: 'Datei',
    Connection: 'Verbindung',
    Schema: 'Schema',
    Tabs: 'Tabs',
    Help: 'Hilfe',
  };

  KEYMAP_GROUPS.fr = {
    Query: 'Requête',
    View: 'Affichage',
    Navigation: 'Navigation',
    File: 'Fichier',
    Connection: 'Connexion',
    Schema: 'Schéma',
    Tabs: 'Onglets',
    Help: 'Aide',
  };

  KEYMAP_GROUPS.es = {
    Query: 'Consulta',
    View: 'Vista',
    Navigation: 'Navegación',
    File: 'Archivo',
    Connection: 'Conexión',
    Schema: 'Esquema',
    Tabs: 'Pestañas',
    Help: 'Ayuda',
  };

  KEYMAP_GROUPS.pl = {
    Query: 'Zapytanie',
    View: 'Widok',
    Navigation: 'Nawigacja',
    File: 'Plik',
    Connection: 'Połączenie',
    Schema: 'Schemat',
    Tabs: 'Karty',
    Help: 'Pomoc',
  };

  KEYMAP_GROUPS.ru = {
    Query: 'Запрос',
    View: 'Вид',
    Navigation: 'Навигация',
    File: 'Файл',
    Connection: 'Подключение',
    Schema: 'Схема',
    Tabs: 'Вкладки',
    Help: 'Справка',
  };

  KEYMAP_LABELS.en = {
    'Run the selection or the statement under the cursor':
      'Run the selection or the statement under the cursor',
    'Show the plan of the statement': 'Show the plan of the statement',
    'Run the whole script': 'Run the whole script',
    'Run again with the same parameter values':
      'Run again with the same parameter values',
    'Expand * to the list of columns': 'Expand * to the list of columns',
    'Format the selection or the statement under the cursor':
      'Format the selection or the statement under the cursor',
    'Format the whole script': 'Format the whole script',
    'Toggle line comment': 'Toggle line comment',
    'Result: pin (keep over the next run)':
      'Result: pin (keep over the next run)',
    'Compare two results …': 'Compare two results …',
    'Run again and compare with the previous result':
      'Run again and compare with the previous result',
    'Table: filter by the value of the cell':
      'Table: filter by the value of the cell',
    'Result: reset filter and order': 'Result: reset filter and order',
    'Result: search …': 'Result: search …',
    'Result: next hit': 'Result: next hit',
    'Result: previous hit': 'Result: previous hit',
    'Edit: edit the cell': 'Edit: edit the cell',
    'Edit: new row': 'Edit: new row',
    'Edit: duplicate the rows': 'Edit: duplicate the rows',
    'Edit: delete the rows (or keep them)':
      'Edit: delete the rows (or keep them)',
    'Edit: fill down': 'Edit: fill down',
    'Edit: undo the change': 'Edit: undo the change',
    'Edit: redo the change': 'Edit: redo the change',
    'Edit: preview the changes …': 'Edit: preview the changes …',
    'Result: summarize the column': 'Result: summarize the column',
    'Commit transaction': 'Commit transaction',
    'Roll back transaction': 'Roll back transaction',
    'Open history': 'Open history',
    'Previous statement from the history':
      'Previous statement from the history',
    'Next statement from the history': 'Next statement from the history',
    'Result: copy as …': 'Result: copy as …',
    'Cancel the running statement': 'Cancel the running statement',
    'Result: show as a chart': 'Result: show as a chart',
    'Result: show the filter row': 'Result: show the filter row',
    'Result: show the row as a form': 'Result: show the row as a form',
    'Result: show the value panel': 'Result: show the value panel',
    'Result: columns …': 'Result: columns …',
    'Result: move the column left': 'Result: move the column left',
    'Result: move the column right': 'Result: move the column right',
    'Show or hide the sidebar': 'Show or hide the sidebar',
    'Split view: side by side': 'Split view: side by side',
    'Split view: one above the other': 'Split view: one above the other',
    'Move tab to the other group': 'Move tab to the other group',
    'Switch to the other group': 'Switch to the other group',
    'Join the groups': 'Join the groups',
    'Show or hide the result area': 'Show or hide the result area',
    'Result area at the bottom / on the right':
      'Result area at the bottom / on the right',
    'Maximize or restore the result area':
      'Maximize or restore the result area',
    'Sidebar: connections and schema': 'Sidebar: connections and schema',
    'Sidebar: history': 'Sidebar: history',
    'Sidebar: saved queries': 'Sidebar: saved queries',
    'Zen mode (only the queries)': 'Zen mode (only the queries)',
    'Choose colour scheme …': 'Choose colour scheme …',
    'Settings …': 'Settings …',
    'Result: next result tab': 'Result: next result tab',
    'Result: previous result tab': 'Result: previous result tab',
    'Result: go to row …': 'Result: go to row …',
    'Result: next other value in the column':
      'Result: next other value in the column',
    'Result: next NULL in the column': 'Result: next NULL in the column',
    'Relations: go to the referenced row':
      'Relations: go to the referenced row',
    'Relations: look at the referenced row':
      'Relations: look at the referenced row',
    'Relations: referenced by …': 'Relations: referenced by …',
    'Relations: back': 'Relations: back',
    'Relations: forward': 'Relations: forward',
    'Go to saved query …': 'Go to saved query …',
    'Command palette': 'Command palette',
    'Go to the editor': 'Go to the editor',
    'Go to the result': 'Go to the result',
    'Go to the sidebar': 'Go to the sidebar',
    'Next area': 'Next area',
    'Previous area': 'Previous area',
    'Go to table, view, tab …': 'Go to table, view, tab …',
    'Export result …': 'Export result …',
    'Open SQL file …': 'Open SQL file …',
    'Save tab as file': 'Save tab as file',
    'Save tab as …': 'Save tab as …',
    'Save as query …': 'Save as query …',
    'New connection …': 'New connection …',
    'Refresh schema': 'Refresh schema',
    'Filter the schema': 'Filter the schema',
    'Search on the server …': 'Search on the server …',
    'Object details and DDL …': 'Object details and DDL …',
    'New tab': 'New tab',
    'Close tab': 'Close tab',
    'Reopen closed tab': 'Reopen closed tab',
    'Next tab': 'Next tab',
    'Previous tab': 'Previous tab',
    'Edit keyboard shortcuts …': 'Edit keyboard shortcuts …',
    'Show keyboard shortcuts': 'Show keyboard shortcuts',
  };

  KEYMAP_LABELS.de = {
    'Run the selection or the statement under the cursor':
      'Auswahl oder Anweisung unter dem Cursor ausführen',
    'Show the plan of the statement': 'Plan der Anweisung zeigen',
    'Run the whole script': 'Ganzes Skript ausführen',
    'Run again with the same parameter values':
      'Mit denselben Parameterwerten erneut ausführen',
    'Expand * to the list of columns': '* zur Spaltenliste aufklappen',
    'Format the selection or the statement under the cursor':
      'Auswahl oder Anweisung unter dem Cursor formatieren',
    'Format the whole script': 'Ganzes Skript formatieren',
    'Toggle line comment': 'Zeilenkommentar umschalten',
    'Result: pin (keep over the next run)':
      'Ergebnis: anpinnen (über den nächsten Lauf behalten)',
    'Compare two results …': 'Zwei Ergebnisse vergleichen …',
    'Run again and compare with the previous result':
      'Erneut ausführen und mit dem vorherigen Ergebnis vergleichen',
    'Table: filter by the value of the cell':
      'Tabelle: nach dem Wert der Zelle filtern',
    'Result: reset filter and order':
      'Ergebnis: Filter und Sortierung zurücksetzen',
    'Result: search …': 'Ergebnis: suchen …',
    'Result: next hit': 'Ergebnis: nächster Treffer',
    'Result: previous hit': 'Ergebnis: voriger Treffer',
    'Edit: edit the cell': 'Bearbeiten: Zelle bearbeiten',
    'Edit: new row': 'Bearbeiten: neue Zeile',
    'Edit: duplicate the rows': 'Bearbeiten: Zeilen duplizieren',
    'Edit: delete the rows (or keep them)':
      'Bearbeiten: Zeilen löschen (oder behalten)',
    'Edit: fill down': 'Bearbeiten: nach unten füllen',
    'Edit: undo the change': 'Bearbeiten: Änderung rückgängig',
    'Edit: redo the change': 'Bearbeiten: Änderung wiederholen',
    'Edit: preview the changes …': 'Bearbeiten: Vorschau der Änderungen …',
    'Result: summarize the column': 'Ergebnis: Spalte zusammenfassen',
    'Commit transaction': 'Transaktion bestätigen (Commit)',
    'Roll back transaction': 'Transaktion zurückrollen (Rollback)',
    'Open history': 'Verlauf öffnen',
    'Previous statement from the history': 'Vorige Anweisung aus dem Verlauf',
    'Next statement from the history': 'Nächste Anweisung aus dem Verlauf',
    'Result: copy as …': 'Ergebnis: Kopieren als …',
    'Cancel the running statement': 'Laufende Anweisung abbrechen',
    'Result: show as a chart': 'Ergebnis: als Diagramm zeigen',
    'Result: show the filter row': 'Ergebnis: Filterzeile zeigen',
    'Result: show the row as a form': 'Ergebnis: Zeile als Formular zeigen',
    'Result: show the value panel': 'Ergebnis: Wert-Feld zeigen',
    'Result: columns …': 'Ergebnis: Spalten …',
    'Result: move the column left': 'Ergebnis: Spalte nach links',
    'Result: move the column right': 'Ergebnis: Spalte nach rechts',
    'Show or hide the sidebar': 'Seitenleiste ein-/ausblenden',
    'Split view: side by side': 'Ansicht teilen: nebeneinander',
    'Split view: one above the other': 'Ansicht teilen: übereinander',
    'Move tab to the other group': 'Tab in die andere Gruppe verschieben',
    'Switch to the other group': 'Zur anderen Gruppe wechseln',
    'Join the groups': 'Teilung aufheben',
    'Show or hide the result area': 'Ergebnisbereich ein-/ausblenden',
    'Result area at the bottom / on the right': 'Ergebnisbereich unten/rechts',
    'Maximize or restore the result area':
      'Ergebnisbereich maximieren/zurück',
    'Sidebar: connections and schema': 'Seitenleiste: Verbindungen und Schema',
    'Sidebar: history': 'Seitenleiste: Verlauf',
    'Sidebar: saved queries': 'Seitenleiste: gespeicherte Abfragen',
    'Zen mode (only the queries)': 'Zen-Modus (nur die Abfragen)',
    'Choose colour scheme …': 'Farbschema wählen …',
    'Settings …': 'Einstellungen …',
    'Result: next result tab': 'Ergebnis: nächster Ergebnis-Reiter',
    'Result: previous result tab': 'Ergebnis: vorheriger Ergebnis-Reiter',
    'Result: go to row …': 'Ergebnis: gehe zu Zeile …',
    'Result: next other value in the column':
      'Ergebnis: nächster anderer Wert in der Spalte',
    'Result: next NULL in the column': 'Ergebnis: nächstes NULL in der Spalte',
    'Relations: go to the referenced row':
      'Beziehungen: zur referenzierten Zeile',
    'Relations: look at the referenced row':
      'Beziehungen: referenzierte Zeile ansehen',
    'Relations: referenced by …': 'Beziehungen: wird referenziert von …',
    'Relations: back': 'Beziehungen: zurück',
    'Relations: forward': 'Beziehungen: vor',
    'Go to saved query …': 'Zu gespeicherter Abfrage springen …',
    'Command palette': 'Befehlspalette',
    'Go to the editor': 'In den Editor',
    'Go to the result': 'In das Ergebnis',
    'Go to the sidebar': 'In die Seitenleiste',
    'Next area': 'Nächster Bereich',
    'Previous area': 'Voriger Bereich',
    'Go to table, view, tab …': 'Springen zu Tabelle, View, Tab …',
    'Export result …': 'Ergebnis exportieren …',
    'Open SQL file …': 'SQL-Datei öffnen …',
    'Save tab as file': 'Tab als Datei speichern',
    'Save tab as …': 'Tab speichern unter …',
    'Save as query …': 'Als Abfrage speichern …',
    'New connection …': 'Neue Verbindung …',
    'Refresh schema': 'Schema aktualisieren',
    'Filter the schema': 'Im Schema filtern',
    'Search on the server …': 'Auf dem Server suchen …',
    'Object details and DDL …': 'Objekt-Details und DDL …',
    'New tab': 'Neuer Tab',
    'Close tab': 'Tab schließen',
    'Reopen closed tab': 'Geschlossenen Tab wiederherstellen',
    'Next tab': 'Nächster Tab',
    'Previous tab': 'Voriger Tab',
    'Edit keyboard shortcuts …': 'Tastenkürzel bearbeiten …',
    'Show keyboard shortcuts': 'Tastenkürzel anzeigen',
  };

  KEYMAP_LABELS.fr = {
    'Run the selection or the statement under the cursor':
      'Exécuter la sélection ou l’instruction sous le curseur',
    'Show the plan of the statement': 'Afficher le plan de l’instruction',
    'Run the whole script': 'Exécuter tout le script',
    'Run again with the same parameter values':
      'Réexécuter avec les mêmes valeurs de paramètres',
    'Expand * to the list of columns': 'Développer * en liste de colonnes',
    'Format the selection or the statement under the cursor':
      'Formater la sélection ou l’instruction sous le curseur',
    'Format the whole script': 'Formater tout le script',
    'Toggle line comment': 'Commenter / décommenter la ligne',
    'Result: pin (keep over the next run)':
      'Résultat : épingler (conserver à l’exécution suivante)',
    'Compare two results …': 'Comparer deux résultats …',
    'Run again and compare with the previous result':
      'Réexécuter et comparer avec le résultat précédent',
    'Table: filter by the value of the cell':
      'Table : filtrer par la valeur de la cellule',
    'Result: reset filter and order':
      'Résultat : réinitialiser le filtre et le tri',
    'Result: search …': 'Résultat : rechercher …',
    'Result: next hit': 'Résultat : occurrence suivante',
    'Result: previous hit': 'Résultat : occurrence précédente',
    'Edit: edit the cell': 'Édition : modifier la cellule',
    'Edit: new row': 'Édition : nouvelle ligne',
    'Edit: duplicate the rows': 'Édition : dupliquer les lignes',
    'Edit: delete the rows (or keep them)':
      'Édition : supprimer les lignes (ou les conserver)',
    'Edit: fill down': 'Édition : recopier vers le bas',
    'Edit: undo the change': 'Édition : annuler la modification',
    'Edit: redo the change': 'Édition : rétablir la modification',
    'Edit: preview the changes …': 'Édition : aperçu des modifications …',
    'Result: summarize the column': 'Résultat : résumer la colonne',
    'Commit transaction': 'Valider la transaction (Commit)',
    'Roll back transaction': 'Annuler la transaction (Rollback)',
    'Open history': 'Ouvrir l’historique',
    'Previous statement from the history':
      'Instruction précédente de l’historique',
    'Next statement from the history': 'Instruction suivante de l’historique',
    'Result: copy as …': 'Résultat : copier comme …',
    'Cancel the running statement': 'Annuler l’instruction en cours',
    'Result: show as a chart': 'Résultat : afficher en graphique',
    'Result: show the filter row': 'Résultat : afficher la ligne de filtre',
    'Result: show the row as a form':
      'Résultat : afficher la ligne en formulaire',
    'Result: show the value panel': 'Résultat : afficher le panneau de valeur',
    'Result: columns …': 'Résultat : colonnes …',
    'Result: move the column left': 'Résultat : déplacer la colonne à gauche',
    'Result: move the column right': 'Résultat : déplacer la colonne à droite',
    'Show or hide the sidebar': 'Afficher ou masquer la barre latérale',
    'Split view: side by side': 'Vue scindée : côte à côte',
    'Split view: one above the other': 'Vue scindée : l’une au-dessus de l’autre',
    'Move tab to the other group': 'Déplacer l’onglet vers l’autre groupe',
    'Switch to the other group': 'Basculer vers l’autre groupe',
    'Join the groups': 'Réunir les groupes',
    'Show or hide the result area':
      'Afficher ou masquer la zone de résultats',
    'Result area at the bottom / on the right':
      'Zone de résultats en bas / à droite',
    'Maximize or restore the result area':
      'Maximiser ou restaurer la zone de résultats',
    'Sidebar: connections and schema': 'Barre latérale : connexions et schéma',
    'Sidebar: history': 'Barre latérale : historique',
    'Sidebar: saved queries': 'Barre latérale : requêtes enregistrées',
    'Zen mode (only the queries)': 'Mode zen (requêtes uniquement)',
    'Choose colour scheme …': 'Choisir un thème de couleurs …',
    'Settings …': 'Réglages …',
    'Result: next result tab': 'Résultat : onglet de résultat suivant',
    'Result: previous result tab': 'Résultat : onglet de résultat précédent',
    'Result: go to row …': 'Résultat : aller à la ligne …',
    'Result: next other value in the column':
      'Résultat : prochaine valeur différente dans la colonne',
    'Result: next NULL in the column':
      'Résultat : prochain NULL dans la colonne',
    'Relations: go to the referenced row':
      'Relations : aller à la ligne référencée',
    'Relations: look at the referenced row':
      'Relations : aperçu de la ligne référencée',
    'Relations: referenced by …': 'Relations : référencé par …',
    'Relations: back': 'Relations : retour',
    'Relations: forward': 'Relations : suivant',
    'Go to saved query …': 'Aller à une requête enregistrée …',
    'Command palette': 'Palette de commandes',
    'Go to the editor': 'Aller à l’éditeur',
    'Go to the result': 'Aller au résultat',
    'Go to the sidebar': 'Aller à la barre latérale',
    'Next area': 'Zone suivante',
    'Previous area': 'Zone précédente',
    'Go to table, view, tab …': 'Aller à une table, vue, onglet …',
    'Export result …': 'Exporter le résultat …',
    'Open SQL file …': 'Ouvrir un fichier SQL …',
    'Save tab as file': 'Enregistrer l’onglet en fichier',
    'Save tab as …': 'Enregistrer l’onglet sous …',
    'Save as query …': 'Enregistrer comme requête …',
    'New connection …': 'Nouvelle connexion …',
    'Refresh schema': 'Actualiser le schéma',
    'Filter the schema': 'Filtrer le schéma',
    'Search on the server …': 'Rechercher sur le serveur …',
    'Object details and DDL …': 'Détails de l’objet et DDL …',
    'New tab': 'Nouvel onglet',
    'Close tab': 'Fermer l’onglet',
    'Reopen closed tab': 'Rouvrir l’onglet fermé',
    'Next tab': 'Onglet suivant',
    'Previous tab': 'Onglet précédent',
    'Edit keyboard shortcuts …': 'Modifier les raccourcis clavier …',
    'Show keyboard shortcuts': 'Afficher les raccourcis clavier',
  };

  KEYMAP_LABELS.es = {
    'Run the selection or the statement under the cursor':
      'Ejecutar la selección o la sentencia bajo el cursor',
    'Show the plan of the statement': 'Mostrar el plan de la sentencia',
    'Run the whole script': 'Ejecutar todo el script',
    'Run again with the same parameter values':
      'Volver a ejecutar con los mismos valores de parámetros',
    'Expand * to the list of columns': 'Expandir * a la lista de columnas',
    'Format the selection or the statement under the cursor':
      'Formatear la selección o la sentencia bajo el cursor',
    'Format the whole script': 'Formatear todo el script',
    'Toggle line comment': 'Alternar comentario de línea',
    'Result: pin (keep over the next run)':
      'Resultado: fijar (mantener en la siguiente ejecución)',
    'Compare two results …': 'Comparar dos resultados …',
    'Run again and compare with the previous result':
      'Volver a ejecutar y comparar con el resultado anterior',
    'Table: filter by the value of the cell':
      'Tabla: filtrar por el valor de la celda',
    'Result: reset filter and order': 'Resultado: restablecer filtro y orden',
    'Result: search …': 'Resultado: buscar …',
    'Result: next hit': 'Resultado: siguiente coincidencia',
    'Result: previous hit': 'Resultado: coincidencia anterior',
    'Edit: edit the cell': 'Edición: editar la celda',
    'Edit: new row': 'Edición: nueva fila',
    'Edit: duplicate the rows': 'Edición: duplicar las filas',
    'Edit: delete the rows (or keep them)':
      'Edición: borrar las filas (o conservarlas)',
    'Edit: fill down': 'Edición: rellenar hacia abajo',
    'Edit: undo the change': 'Edición: deshacer el cambio',
    'Edit: redo the change': 'Edición: rehacer el cambio',
    'Edit: preview the changes …': 'Edición: vista previa de cambios …',
    'Result: summarize the column': 'Resultado: resumir la columna',
    'Commit transaction': 'Confirmar transacción (Commit)',
    'Roll back transaction': 'Revertir transacción (Rollback)',
    'Open history': 'Abrir historial',
    'Previous statement from the history': 'Sentencia anterior del historial',
    'Next statement from the history': 'Siguiente sentencia del historial',
    'Result: copy as …': 'Resultado: copiar como …',
    'Cancel the running statement': 'Cancelar la sentencia en ejecución',
    'Result: show as a chart': 'Resultado: mostrar como gráfico',
    'Result: show the filter row': 'Resultado: mostrar la fila de filtro',
    'Result: show the row as a form':
      'Resultado: mostrar la fila como formulario',
    'Result: show the value panel': 'Resultado: mostrar el panel de valor',
    'Result: columns …': 'Resultado: columnas …',
    'Result: move the column left': 'Resultado: mover columna a la izquierda',
    'Result: move the column right': 'Resultado: mover columna a la derecha',
    'Show or hide the sidebar': 'Mostrar u ocultar la barra lateral',
    'Split view: side by side': 'Vista dividida: lado a lado',
    'Split view: one above the other': 'Vista dividida: una encima de otra',
    'Move tab to the other group': 'Mover pestaña al otro grupo',
    'Switch to the other group': 'Cambiar al otro grupo',
    'Join the groups': 'Unir los grupos',
    'Show or hide the result area': 'Mostrar u ocultar el área de resultados',
    'Result area at the bottom / on the right':
      'Área de resultados abajo / a la derecha',
    'Maximize or restore the result area':
      'Maximizar o restaurar el área de resultados',
    'Sidebar: connections and schema': 'Barra lateral: conexiones y esquema',
    'Sidebar: history': 'Barra lateral: historial',
    'Sidebar: saved queries': 'Barra lateral: consultas guardadas',
    'Zen mode (only the queries)': 'Modo zen (solo las consultas)',
    'Choose colour scheme …': 'Elegir tema de color …',
    'Settings …': 'Ajustes …',
    'Result: next result tab': 'Resultado: siguiente pestaña de resultado',
    'Result: previous result tab': 'Resultado: pestaña de resultado anterior',
    'Result: go to row …': 'Resultado: ir a la fila …',
    'Result: next other value in the column':
      'Resultado: siguiente valor distinto en la columna',
    'Result: next NULL in the column':
      'Resultado: siguiente NULL en la columna',
    'Relations: go to the referenced row':
      'Relaciones: ir a la fila referenciada',
    'Relations: look at the referenced row':
      'Relaciones: ver la fila referenciada',
    'Relations: referenced by …': 'Relaciones: referenciado por …',
    'Relations: back': 'Relaciones: atrás',
    'Relations: forward': 'Relaciones: adelante',
    'Go to saved query …': 'Ir a consulta guardada …',
    'Command palette': 'Paleta de comandos',
    'Go to the editor': 'Ir al editor',
    'Go to the result': 'Ir al resultado',
    'Go to the sidebar': 'Ir a la barra lateral',
    'Next area': 'Siguiente área',
    'Previous area': 'Área anterior',
    'Go to table, view, tab …': 'Ir a tabla, vista, pestaña …',
    'Export result …': 'Exportar resultado …',
    'Open SQL file …': 'Abrir archivo SQL …',
    'Save tab as file': 'Guardar pestaña como archivo',
    'Save tab as …': 'Guardar pestaña como …',
    'Save as query …': 'Guardar como consulta …',
    'New connection …': 'Nueva conexión …',
    'Refresh schema': 'Actualizar esquema',
    'Filter the schema': 'Filtrar el esquema',
    'Search on the server …': 'Buscar en el servidor …',
    'Object details and DDL …': 'Detalles del objeto y DDL …',
    'New tab': 'Nueva pestaña',
    'Close tab': 'Cerrar pestaña',
    'Reopen closed tab': 'Reabrir pestaña cerrada',
    'Next tab': 'Siguiente pestaña',
    'Previous tab': 'Pestaña anterior',
    'Edit keyboard shortcuts …': 'Editar atajos de teclado …',
    'Show keyboard shortcuts': 'Mostrar atajos de teclado',
  };

  KEYMAP_LABELS.pl = {
    'Run the selection or the statement under the cursor':
      'Uruchom zaznaczenie lub polecenie pod kursorem',
    'Show the plan of the statement': 'Pokaż plan polecenia',
    'Run the whole script': 'Uruchom cały skrypt',
    'Run again with the same parameter values':
      'Uruchom ponownie z tymi samymi parametrami',
    'Expand * to the list of columns': 'Rozwiń * do listy kolumn',
    'Format the selection or the statement under the cursor':
      'Formatuj zaznaczenie lub polecenie pod kursorem',
    'Format the whole script': 'Formatuj cały skrypt',
    'Toggle line comment': 'Przełącz komentarz wiersza',
    'Result: pin (keep over the next run)':
      'Wynik: przypnij (zachowaj przy kolejnym uruchomieniu)',
    'Compare two results …': 'Porównaj dwa wyniki …',
    'Run again and compare with the previous result':
      'Uruchom ponownie i porównaj z poprzednim wynikiem',
    'Table: filter by the value of the cell':
      'Tabela: filtruj według wartości komórki',
    'Result: reset filter and order': 'Wynik: wyczyść filtr i sortowanie',
    'Result: search …': 'Wynik: szukaj …',
    'Result: next hit': 'Wynik: następne trafienie',
    'Result: previous hit': 'Wynik: poprzednie trafienie',
    'Edit: edit the cell': 'Edycja: edytuj komórkę',
    'Edit: new row': 'Edycja: nowy wiersz',
    'Edit: duplicate the rows': 'Edycja: duplikuj wiersze',
    'Edit: delete the rows (or keep them)':
      'Edycja: usuń wiersze (lub zachowaj)',
    'Edit: fill down': 'Edycja: wypełnij w dół',
    'Edit: undo the change': 'Edycja: cofnij zmianę',
    'Edit: redo the change': 'Edycja: ponów zmianę',
    'Edit: preview the changes …': 'Edycja: podgląd zmian …',
    'Result: summarize the column': 'Wynik: podsumuj kolumnę',
    'Commit transaction': 'Zatwierdź transakcję (Commit)',
    'Roll back transaction': 'Wycofaj transakcję (Rollback)',
    'Open history': 'Otwórz historię',
    'Previous statement from the history': 'Poprzednie polecenie z historii',
    'Next statement from the history': 'Następne polecenie z historii',
    'Result: copy as …': 'Wynik: kopiuj jako …',
    'Cancel the running statement': 'Anuluj uruchomione polecenie',
    'Result: show as a chart': 'Wynik: pokaż jako wykres',
    'Result: show the filter row': 'Wynik: pokaż wiersz filtra',
    'Result: show the row as a form': 'Wynik: pokaż wiersz jako formularz',
    'Result: show the value panel': 'Wynik: pokaż panel wartości',
    'Result: columns …': 'Wynik: kolumny …',
    'Result: move the column left': 'Wynik: przesuń kolumnę w lewo',
    'Result: move the column right': 'Wynik: przesuń kolumnę w prawo',
    'Show or hide the sidebar': 'Pokaż lub ukryj panel boczny',
    'Split view: side by side': 'Podziel widok: obok siebie',
    'Split view: one above the other': 'Podziel widok: jeden nad drugim',
    'Move tab to the other group': 'Przenieś kartę do drugiej grupy',
    'Switch to the other group': 'Przełącz na drugą grupę',
    'Join the groups': 'Połącz grupy',
    'Show or hide the result area': 'Pokaż lub ukryj obszar wyników',
    'Result area at the bottom / on the right':
      'Obszar wyników na dole / po prawej',
    'Maximize or restore the result area':
      'Maksymalizuj lub przywróć obszar wyników',
    'Sidebar: connections and schema': 'Panel boczny: połączenia i schemat',
    'Sidebar: history': 'Panel boczny: historia',
    'Sidebar: saved queries': 'Panel boczny: zapisane zapytania',
    'Zen mode (only the queries)': 'Tryb zen (tylko zapytania)',
    'Choose colour scheme …': 'Wybierz motyw kolorów …',
    'Settings …': 'Ustawienia …',
    'Result: next result tab': 'Wynik: następna karta wyniku',
    'Result: previous result tab': 'Wynik: poprzednia karta wyniku',
    'Result: go to row …': 'Wynik: przejdź do wiersza …',
    'Result: next other value in the column':
      'Wynik: następna inna wartość w kolumnie',
    'Result: next NULL in the column': 'Wynik: następny NULL w kolumnie',
    'Relations: go to the referenced row':
      'Relacje: przejdź do wskazanego wiersza',
    'Relations: look at the referenced row':
      'Relacje: podgląd wskazanego wiersza',
    'Relations: referenced by …': 'Relacje: wskazywany przez …',
    'Relations: back': 'Relacje: wstecz',
    'Relations: forward': 'Relacje: dalej',
    'Go to saved query …': 'Przejdź do zapisanego zapytania …',
    'Command palette': 'Paleta poleceń',
    'Go to the editor': 'Przejdź do edytora',
    'Go to the result': 'Przejdź do wyniku',
    'Go to the sidebar': 'Przejdź do panelu bocznego',
    'Next area': 'Następny obszar',
    'Previous area': 'Poprzedni obszar',
    'Go to table, view, tab …': 'Przejdź do tabeli, widoku, karty …',
    'Export result …': 'Eksportuj wynik …',
    'Open SQL file …': 'Otwórz plik SQL …',
    'Save tab as file': 'Zapisz kartę jako plik',
    'Save tab as …': 'Zapisz kartę jako …',
    'Save as query …': 'Zapisz jako zapytanie …',
    'New connection …': 'Nowe połączenie …',
    'Refresh schema': 'Odśwież schemat',
    'Filter the schema': 'Filtruj schemat',
    'Search on the server …': 'Szukaj na serwerze …',
    'Object details and DDL …': 'Szczegóły obiektu i DDL …',
    'New tab': 'Nowa karta',
    'Close tab': 'Zamknij kartę',
    'Reopen closed tab': 'Otwórz ponownie zamkniętą kartę',
    'Next tab': 'Następna karta',
    'Previous tab': 'Poprzednia karta',
    'Edit keyboard shortcuts …': 'Edytuj skróty klawiszowe …',
    'Show keyboard shortcuts': 'Pokaż skróty klawiszowe',
  };

  KEYMAP_LABELS.ru = {
    'Run the selection or the statement under the cursor':
      'Выполнить выделение или запрос под курсором',
    'Show the plan of the statement': 'Показать план запроса',
    'Run the whole script': 'Выполнить весь скрипт',
    'Run again with the same parameter values':
      'Выполнить снова с теми же значениями параметров',
    'Expand * to the list of columns': 'Развернуть * в список колонок',
    'Format the selection or the statement under the cursor':
      'Форматировать выделение или запрос под курсором',
    'Format the whole script': 'Форматировать весь скрипт',
    'Toggle line comment': 'Переключить комментарий строки',
    'Result: pin (keep over the next run)':
      'Результат: закрепить (сохранить при следующем запуске)',
    'Compare two results …': 'Сравнить два результата …',
    'Run again and compare with the previous result':
      'Выполнить снова и сравнить с предыдущим результатом',
    'Table: filter by the value of the cell':
      'Таблица: фильтровать по значению ячейки',
    'Result: reset filter and order': 'Результат: сбросить фильтр и сортировку',
    'Result: search …': 'Результат: поиск …',
    'Result: next hit': 'Результат: следующее совпадение',
    'Result: previous hit': 'Результат: предыдущее совпадение',
    'Edit: edit the cell': 'Правка: редактировать ячейку',
    'Edit: new row': 'Правка: новая строка',
    'Edit: duplicate the rows': 'Правка: дублировать строки',
    'Edit: delete the rows (or keep them)':
      'Правка: удалить строки (или оставить)',
    'Edit: fill down': 'Правка: заполнить вниз',
    'Edit: undo the change': 'Правка: отменить изменение',
    'Edit: redo the change': 'Правка: повторить изменение',
    'Edit: preview the changes …': 'Правка: предпросмотр изменений …',
    'Result: summarize the column': 'Результат: сводка по колонке',
    'Commit transaction': 'Зафиксировать транзакцию (Commit)',
    'Roll back transaction': 'Откатить транзакцию (Rollback)',
    'Open history': 'Открыть историю',
    'Previous statement from the history': 'Предыдущий запрос из истории',
    'Next statement from the history': 'Следующий запрос из истории',
    'Result: copy as …': 'Результат: копировать как …',
    'Cancel the running statement': 'Отменить выполняемый запрос',
    'Result: show as a chart': 'Результат: показать как график',
    'Result: show the filter row': 'Результат: показать строку фильтра',
    'Result: show the row as a form': 'Результат: показать строку как форму',
    'Result: show the value panel': 'Результат: показать панель значения',
    'Result: columns …': 'Результат: колонки …',
    'Result: move the column left': 'Результат: сдвинуть колонку влево',
    'Result: move the column right': 'Результат: сдвинуть колонку вправо',
    'Show or hide the sidebar': 'Показать или скрыть боковую панель',
    'Split view: side by side': 'Разделить вид: рядом',
    'Split view: one above the other': 'Разделить вид: друг над другом',
    'Move tab to the other group': 'Перенести вкладку в другую группу',
    'Switch to the other group': 'Перейти в другую группу',
    'Join the groups': 'Объединить группы',
    'Show or hide the result area': 'Показать или скрыть область результата',
    'Result area at the bottom / on the right':
      'Область результата снизу / справа',
    'Maximize or restore the result area':
      'Развернуть или восстановить область результата',
    'Sidebar: connections and schema': 'Боковая панель: подключения и схема',
    'Sidebar: history': 'Боковая панель: история',
    'Sidebar: saved queries': 'Боковая панель: сохранённые запросы',
    'Zen mode (only the queries)': 'Режим дзен (только запросы)',
    'Choose colour scheme …': 'Выбрать цветовую схему …',
    'Settings …': 'Настройки …',
    'Result: next result tab': 'Результат: следующая вкладка результата',
    'Result: previous result tab': 'Результат: предыдущая вкладка результата',
    'Result: go to row …': 'Результат: перейти к строке …',
    'Result: next other value in the column':
      'Результат: следующее другое значение в колонке',
    'Result: next NULL in the column': 'Результат: следующий NULL в колонке',
    'Relations: go to the referenced row':
      'Связи: перейти к связанной строке',
    'Relations: look at the referenced row':
      'Связи: посмотреть связанную строку',
    'Relations: referenced by …': 'Связи: на строку ссылаются …',
    'Relations: back': 'Связи: назад',
    'Relations: forward': 'Связи: вперёд',
    'Go to saved query …': 'Перейти к сохранённому запросу …',
    'Command palette': 'Палитра команд',
    'Go to the editor': 'Перейти в редактор',
    'Go to the result': 'Перейти к результату',
    'Go to the sidebar': 'Перейти на боковую панель',
    'Next area': 'Следующая область',
    'Previous area': 'Предыдущая область',
    'Go to table, view, tab …': 'Перейти к таблице, представлению, вкладке …',
    'Export result …': 'Экспортировать результат …',
    'Open SQL file …': 'Открыть SQL-файл …',
    'Save tab as file': 'Сохранить вкладку как файл',
    'Save tab as …': 'Сохранить вкладку как …',
    'Save as query …': 'Сохранить как запрос …',
    'New connection …': 'Новое подключение …',
    'Refresh schema': 'Обновить схему',
    'Filter the schema': 'Фильтровать схему',
    'Search on the server …': 'Поиск на сервере …',
    'Object details and DDL …': 'Сведения об объекте и DDL …',
    'New tab': 'Новая вкладка',
    'Close tab': 'Закрыть вкладку',
    'Reopen closed tab': 'Открыть закрытую вкладку',
    'Next tab': 'Следующая вкладка',
    'Previous tab': 'Предыдущая вкладка',
    'Edit keyboard shortcuts …': 'Редактировать сочетания клавиш …',
    'Show keyboard shortcuts': 'Показать сочетания клавиш',
  };

  let currentLang = 'en';
  let propagateQuery = false;

  function normalizeLang(raw) {
    if (!raw || typeof raw !== 'string') return null;
    const base = raw.trim().toLowerCase().split(/[-_]/)[0];
    return SUPPORTED.includes(base) ? base : null;
  }

  function detectInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const fromUrl = normalizeLang(params.get('lang'));
      if (fromUrl) {
        propagateQuery = true;
        return fromUrl;
      }
    } catch {
      // ignore URL parsing errors
    }

    try {
      const fromStorage = normalizeLang(window.localStorage.getItem(STORAGE_KEY));
      if (fromStorage) return fromStorage;
    } catch {
      // ignore storage errors
    }

    const browserLangs =
      Array.isArray(navigator.languages) && navigator.languages.length > 0
        ? navigator.languages
        : [navigator.language];
    for (const candidate of browserLangs) {
      const match = normalizeLang(candidate);
      if (match) return match;
    }
    return 'en';
  }

  function detectPage() {
    const attr = document.documentElement.getAttribute('data-i18n-page');
    if (attr && ['index', 'features', 'databases', 'ai', 'keyboard'].includes(attr)) {
      return attr;
    }
    const path = (window.location.pathname || '').toLowerCase();
    if (path.endsWith('features.html') || path.endsWith('/features')) return 'features';
    if (path.endsWith('databases.html') || path.endsWith('/databases')) return 'databases';
    if (path.endsWith('ai.html') || path.endsWith('/ai')) return 'ai';
    if (path.endsWith('keyboard.html') || path.endsWith('/keyboard')) return 'keyboard';
    return 'index';
  }

  function isSafeUrl(url) {
    if (!url || typeof url !== 'string') return false;
    const trimmed = url.trim();
    if (!trimmed || /[\u0000-\u001f\u007f\s]/.test(trimmed)) return false;
    if (trimmed.startsWith('https://')) {
      try {
        return new URL(trimmed).protocol === 'https:';
      } catch {
        return false;
      }
    }
    if (trimmed.startsWith('//') || /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) {
      return false;
    }
    return /^[a-zA-Z0-9._#/?=&%-]+$/.test(trimmed);
  }

  function findClosingToken(str, start) {
    let depth = 1;
    let i = start;
    while (i < str.length - 1) {
      if (str[i] === '{' && str[i + 1] === '{') {
        depth += 1;
        i += 2;
        continue;
      }
      if (str[i] === '}' && str[i + 1] === '}') {
        depth -= 1;
        if (depth === 0) return i;
        i += 2;
        continue;
      }
      i += 1;
    }
    return -1;
  }

  function appendRichNodes(parent, template) {
    let pos = 0;
    while (pos < template.length) {
      const open = template.indexOf('{{', pos);
      if (open === -1) {
        parent.appendChild(document.createTextNode(template.slice(pos)));
        return;
      }
      if (open > pos) {
        parent.appendChild(document.createTextNode(template.slice(pos, open)));
      }
      const colon = template.indexOf(':', open + 2);
      const tag = colon > open + 2 ? template.slice(open + 2, colon) : '';
      if (!['code', 'b', 'kbd', 'accent', 'mono', 'i', 'a'].includes(tag)) {
        parent.appendChild(document.createTextNode('{{'));
        pos = open + 2;
        continue;
      }
      const close = findClosingToken(template, colon + 1);
      if (close === -1) {
        parent.appendChild(document.createTextNode(template.slice(open)));
        return;
      }
      const content = template.slice(colon + 1, close);
      if (tag === 'code' || tag === 'kbd') {
        const node = document.createElement(tag);
        node.textContent = content;
        parent.appendChild(node);
      } else if (tag === 'mono') {
        const node = document.createElement('span');
        node.className = 'mono';
        node.textContent = content;
        parent.appendChild(node);
      } else if (tag === 'accent') {
        const node = document.createElement('span');
        node.className = 'accent';
        appendRichNodes(node, content);
        parent.appendChild(node);
      } else if (tag === 'b' || tag === 'i') {
        const node = document.createElement(tag);
        appendRichNodes(node, content);
        parent.appendChild(node);
      } else if (tag === 'a') {
        const sep = content.indexOf('|');
        const url = sep >= 0 ? content.slice(0, sep).trim() : '';
        const label = sep >= 0 ? content.slice(sep + 1) : content;
        if (isSafeUrl(url)) {
          const link = document.createElement('a');
          link.setAttribute('href', url);
          appendRichNodes(link, label);
          parent.appendChild(link);
        } else {
          parent.appendChild(document.createTextNode(label));
        }
      }
      pos = close + 2;
    }
  }

  function renderRichText(element, template) {
    if (element.namespaceURI === 'http://www.w3.org/2000/svg' || !template.includes('{{')) {
      element.textContent = template;
      return;
    }
    const fragment = document.createDocumentFragment();
    appendRichNodes(fragment, template);
    element.replaceChildren(fragment);
  }

  function translateKeymap(active, dict) {
    const rows = document.querySelectorAll('#keymap tbody tr');
    if (!rows.length) return;
    const groupMap = KEYMAP_GROUPS[active] || KEYMAP_GROUPS.en;
    const labelMap = KEYMAP_LABELS[active] || KEYMAP_LABELS.en;
    const orWord = dict['common.or'] || TRANSLATIONS.en['common.or'];

    for (const row of rows) {
      if (row.classList.contains('group-row')) {
        const th = row.querySelector('th');
        if (!th) continue;
        if (!th.dataset.enText) th.dataset.enText = th.textContent.trim();
        const key = th.dataset.enText;
        const val = groupMap[key] ?? KEYMAP_GROUPS.en[key];
        if (typeof val === 'string') th.textContent = val;
        continue;
      }

      const td = row.cells[0];
      if (td) {
        if (!td.dataset.enText) td.dataset.enText = td.textContent.trim();
        const key = td.dataset.enText;
        const val = labelMap[key] ?? KEYMAP_LABELS.en[key];
        if (typeof val === 'string') td.textContent = val;
      }

      for (const sep of row.querySelectorAll('span.no')) {
        if (!sep.dataset.enText) sep.dataset.enText = sep.textContent.trim();
        if (sep.dataset.enText === 'or') {
          sep.textContent = orWord;
        }
      }
    }
  }

  function translateSwatches(dict) {
    const buttons = document.querySelectorAll('.schemes .swatch');
    if (!buttons.length) return;
    const names = {
      Dark: dict['common.schemeDark'] || TRANSLATIONS.en['common.schemeDark'],
      Light: dict['common.schemeLight'] || TRANSLATIONS.en['common.schemeLight'],
    };
    for (const btn of buttons) {
      if (!btn.dataset.enText) btn.dataset.enText = btn.textContent.trim();
      const target = names[btn.dataset.enText];
      if (typeof target !== 'string') continue;
      const icon = btn.querySelector('i');
      if (icon) {
        btn.replaceChildren(icon, document.createTextNode(target));
      } else {
        btn.textContent = target;
      }
    }
  }

  function translateStatLabels(dict) {
    for (const el of document.querySelectorAll('[data-i18n-stat-label]')) {
      const key = el.getAttribute('data-i18n-stat-label');
      const value = key ? (dict[key] ?? TRANSLATIONS.en[key]) : undefined;
      if (typeof value !== 'string') continue;
      const span = Array.from(el.children).find((c) => c.tagName === 'SPAN');
      if (span) renderRichText(span, value);
    }
  }

  function updateInternalLinks(active) {
    if (!propagateQuery) return;
    for (const link of document.querySelectorAll('a[href]')) {
      let base = link.dataset.baseHref;
      if (!base) {
        const raw = link.getAttribute('href') || '';
        if (!INTERNAL_PAGE_RE.test(raw)) continue;
        base = raw;
        link.dataset.baseHref = base;
      }
      const hashIdx = base.indexOf('#');
      const path = hashIdx >= 0 ? base.slice(0, hashIdx) : base;
      const hash = hashIdx >= 0 ? base.slice(hashIdx) : '';
      link.setAttribute('href', `${path}?lang=${active}${hash}`);
    }
  }

  function t(key, params) {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    let value = dict[key];
    if (typeof value !== 'string') {
      value = TRANSLATIONS.en[key];
    }
    if (typeof value !== 'string') return key;
    if (params && typeof params === 'object') {
      value = value.replace(/\{([a-zA-Z0-9_]+)\}/g, (match, name) =>
        Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : match,
      );
    }
    return value;
  }

  function getLang() {
    return currentLang;
  }

  function applyLanguage(lang, persist = true) {
    const active = normalizeLang(lang) || 'en';
    currentLang = active;
    const dict = TRANSLATIONS[active] || TRANSLATIONS.en;
    const page = detectPage();

    document.documentElement.lang = active;

    const title = dict[`meta.${page}.title`] || TRANSLATIONS.en[`meta.${page}.title`];
    if (title) document.title = title;

    const desc = dict[`meta.${page}.description`] || TRANSLATIONS.en[`meta.${page}.description`];
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && desc) metaDesc.setAttribute('content', desc);

    const ogTitle = dict[`meta.${page}.ogTitle`] || TRANSLATIONS.en[`meta.${page}.ogTitle`];
    const metaOgTitle = document.querySelector('meta[property="og:title"]');
    if (metaOgTitle && ogTitle) metaOgTitle.setAttribute('content', ogTitle);

    const ogDesc =
      dict[`meta.${page}.ogDescription`] || TRANSLATIONS.en[`meta.${page}.ogDescription`];
    const metaOgDesc = document.querySelector('meta[property="og:description"]');
    if (metaOgDesc && ogDesc) metaOgDesc.setAttribute('content', ogDesc);

    for (const el of document.querySelectorAll('[data-i18n]')) {
      const key = el.getAttribute('data-i18n');
      const value = key ? (dict[key] ?? TRANSLATIONS.en[key]) : undefined;
      if (typeof value === 'string') {
        renderRichText(el, value);
      }
    }

    for (const [attr, targetAttr] of [
      ['data-i18n-aria-label', 'aria-label'],
      ['data-i18n-alt', 'alt'],
      ['data-i18n-placeholder', 'placeholder'],
      ['data-i18n-title', 'title'],
      ['data-i18n-data-title', 'data-title'],
    ]) {
      for (const el of document.querySelectorAll(`[${attr}]`)) {
        const key = el.getAttribute(attr);
        const value = key ? (dict[key] ?? TRANSLATIONS.en[key]) : undefined;
        if (typeof value === 'string') {
          el.setAttribute(targetAttr, value);
        }
      }
    }

    translateStatLabels(dict);
    translateSwatches(dict);
    translateKeymap(active, dict);

    const select = document.getElementById('site-lang-select');
    if (select && select.value !== active) {
      select.value = active;
    }

    if (persist) {
      propagateQuery = true;
      try {
        window.localStorage.setItem(STORAGE_KEY, active);
      } catch {
        // ignore storage errors
      }
      try {
        const url = new URL(window.location.href);
        url.searchParams.set('lang', active);
        window.history.replaceState(null, '', url.toString());
      } catch {
        // ignore history errors (e.g. file://)
      }
    }

    updateInternalLinks(active);

    document.dispatchEvent(
      new CustomEvent('sc-lang-change', {
        bubbles: true,
        detail: { lang: active },
      }),
    );
  }

  window.SC_I18N = { getLang, t, applyLanguage };

  function init() {
    const initial = detectInitialLang();
    applyLanguage(initial, false);

    const select = document.getElementById('site-lang-select');
    if (select) {
      select.addEventListener('change', (event) => {
        applyLanguage(event.target.value, true);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
