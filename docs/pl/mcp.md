# Sterowanie AI przez MCP

> [English](../mcp.md) · [Deutsch](../de/mcp.md) · [Français](../fr/mcp.md) · [Español](../es/mcp.md) · **[Polski](mcp.md)** · [Русский](../ru/mcp.md)

Asystent AI działający na tym samym komputerze (Claude Code i inne) może korzystać ze Schema Commandera poprzez
[Model Context Protocol](https://modelcontextprotocol.io): odczytywać strukturę, uruchamiać zapytania tylko do odczytu
oraz **proponować** instrukcje. Domyślnie **wyłączone**. Prompt 048, projekt `prompts/done/048-mcp-ki.design.md`.

## Budowa

```
Asystent ──stdio (MCP)──▶ schema-commander-mcp ──TCP 127.0.0.1 + token──▶ Aplikacja (most) ──▶ Narzędzia w backendzie
                          (sidecar obok aplikacji)                         src-tauri/src/mcp.rs
```

- **Sidecar** (`src-tauri/mcp`, crate `sc-mcp`, tylko biblioteka standardowa i `serde`) rozmawia w MCP po stdio i
  przekazuje każde wywołanie przez most do uruchomionej aplikacji. Nie ma dostępu do baz i niczego nie loguje.
- **Most** nasłuchuje wyłącznie gdy sterowanie AI jest włączone, tylko na `127.0.0.1`, na losowym porcie. Port oraz
  świeży 256-bitowy token trafiają do `mcp.json` w katalogu konfiguracji aplikacji, dostępnego wyłącznie dla
  użytkownika (Unix: `0600`). Po wyłączeniu: brak otwartego portu i brak pliku.
- **Narzędzia** działają w backendzie (`mcp.rs`). Tam — i tylko tam — zapada decyzja, na co zezwala dane połączenie.

## Konfiguracja

1. Menu **Schemat → Sterowanie AI (MCP) …**, włącz.
2. Dla każdego połączenia określ, co wolno asystentowi.
3. Kliknij „Kopiuj polecenie dla Claude Code” i uruchom je w terminalu
   (`claude mcp add schema-commander -- <ścieżka>/schema-commander-mcp`), lub skopiuj wpis konfiguracji dla innego
   asystenta.
4. „Testuj połączenie” uruchamia sidecar tak jak asystent i odpytuje przez niego aplikację.

Podczas rozwoju `pnpm mcp:dev` umieszcza sidecar w `src-tauri/target/debug`. Dla pakietu
`node scripts/mcp-sidecar.mjs [cel]` buduje go do `src-tauri/binaries/`, a dołączany jest przez
`--config src-tauri/tauri.sidecar.conf.json` (tak robi workflow wydaniowy).

## Uprawnienia na połączenie

| Poziom | Dozwolone |
|---|---|
| wyłączone | nic — połączenie nie jest nawet wymieniane |
| tylko struktura | schematy, tabele, kolumny, klucze, DDL |
| zapytania odczytu | dodatkowo `run_query` i `explain_query` |
| zapis jako propozycja | dodatkowo propozycje zapisu — każda zatwierdzana osobno przez użytkownika |

- Każde połączenie z poziomem ochrony (potwierdzenie lub tylko do odczytu) pozostaje **wyłączone**, dopóki użytkownik
  nie nada mu jawnego poziomu; ustawienie domyślne dotyczy wyłącznie połączeń bez ochrony — i samo ma wartość
  „wyłączone”.
- Połączenie „tylko do odczytu” nigdy nie zapisuje, nawet jako propozycja.
- Asystent nigdy nie otwiera połączeń samodzielnie: pracuje wyłącznie na tych otwartych przez użytkownika.

## Narzędzia

| Narzędzie | Poziom | Co robi |
|---|---|---|
| `status` | – | Wersja i limity |
| `list_connections` | – | ID, nazwa, rodzaj, otwarte, poziom — bez hosta, użytkownika i hasła |
| `get_schema` | struktura | Schematy lub obiekty danego schematu |
| `describe_table` | struktura | Kolumny, klucze, relacje, DDL |
| `run_query` | odczyt | **Jedna** instrukcja tylko do odczytu, z limitami |
| `explain_query` | odczyt | Szacowany plan wykonania, bez uruchamiania |
| `write_to_tab` | struktura (z połączeniem) | Wpisuje tekst do nowej karty — nic się nie uruchamia |
| `propose_query` | odczyt / zapis | Proponuje instrukcję użytkownikowi; uruchamiana dopiero po kliknięciu |

`tools.snapshot.json` utrwala opisy narzędzi; każda zmiana wymaga świadomej decyzji
(`UPDATE_SNAPSHOT=1 cargo test -p sc-mcp`).

## Co oznacza „tylko do odczytu”

`run_query` przyjmuje wyłącznie to, co strażnik (`guard::classify`, Prompt 012) uzna za odczyt, i wykonuje na osobnej
sesji, która **po stronie serwera** jest tylko do odczytu (PostgreSQL `default_transaction_read_only`, MySQL
`SET SESSION TRANSACTION READ ONLY`, SQLite `query_only`, ClickHouse `readonly = 1`, Trino/Presto
`START TRANSACTION READ ONLY` utrzymywane przez sterownik; SQL Server i Oracle nie mają takiego trybu — tam instrukcja
biegnie w transakcji, która jest zawsze wycofywana; w DuckDB dla asystenta nie uruchamia się żadnego zapytania, bo
mogłoby odczytać dowolny plik z komputera). Maksymalnie 30 sekund. Jedna instrukcja na wywołanie; `BEGIN`, `COMMIT`,
`USE`, `SET` i podobne nie są traktowane jako odczyt.

## Co może opuścić aplikację

- Wiersze na odpowiedź (domyślnie 200, maks. 1 000), znaki na odpowiedź (domyślnie 100 000), znaki na wartość (2 000).
  O każdym obcięciu informuje odpowiedź (`truncated`, komunikaty).
- Kolumny, których **nazwa** zawiera `password`, `passwd`, `pwd`, `secret`, `token`, `api_key`, `private_key`,
  `credential` lub wzorzec użytkownika, wracają jako `[hidden]`. Jest to filtr po nazwie: alias
  (`SELECT password AS x`) albo wyrażenie potrafią go ominąć. Dla pełnej pewności ustaw połączenie na „tylko struktura”
  albo załóż asystentowi osobnego użytkownika bazy bez uprawnień do tych kolumn.
- „Tylko struktura, nigdy dane”: żadna instrukcja asystenta nie jest uruchamiana, nawet plan wykonania (jego szacunki
  pochodzą z danych).
- Jeśli instrukcja odwołująca się do ukrytego wzorca zakończy się błędem, zwracana jest wyłącznie informacja o niepowodzeniu
  — treść błędu mogłaby cytować wartości.
- Wszystko, co asystent odczyta, trafia do niego, a tym samym do jego dostawcy.

## Propozycje

Zapis nigdy nie uruchamia się bezpośrednio. `propose_query` pokazuje użytkownikowi instrukcję, połączenie i uzasadnienie
asystenta (jako zwykły tekst). „Uruchom” otwiera kartę i wykonuje instrukcję tak jak wpisaną ręcznie — z ochroną
połączenia i zapisem w historii. Asystent dowiaduje się jedynie, czy została zaakceptowana, ile wierszy zmieniła lub
poznaje początek błędu. Każda propozycja ma osobne okno dialogowe; przycisk „Uruchom” jest przez chwilę nieaktywny, a po
pięciu minutach (tyle czeka asystent) propozycja wygasa. Znaki niewidoczne i zmieniające kierunek tekstu są odrzucane:
to, co czytasz, dokładnie się uruchomi.

## Widoczność

- Pasek stanu: „AI połączone”, dopóki podłączony jest jakikolwiek asystent.
- Dziennik w oknie dialogowym: każde wywołanie z narzędziem, połączeniem, instrukcją, liczbą wierszy i wynikiem —
  wyłącznie w pamięci.
- „Rozłącz” odcina wszystkich asystentów; wyłączenie MCP zamyka port i usuwa plik `mcp.json`.

## Dane nie są instrukcjami

Tekst z bazy danych — wartości, nazwy, komentarze — może udawać polecenie dla asystenta. Aplikacja niczego z danych nie
wykonuje; odpowiedzi oraz instrukcje dla asystenta wyraźnie informują go, że wartości są danymi. Czy się do tego
zastosuje, nie zależy od aplikacji — dlatego każdy zapis wymaga kliknięcia użytkownika na instrukcji, którą sam może
przeczytać.
