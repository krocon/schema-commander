# Lanzamiento y distribución

> [English](../release.md) · [Deutsch](../de/release.md) · [Français](../fr/release.md) · **[Español](release.md)** · [Polski](../pl/release.md) · [Русский](../ru/release.md)

> Estado: Prompt 034 (diseño: `prompts/done/034-release.design.md`). **Lanzamientos, etiquetas, firma y publicación
> requieren la aprobación expresa de Marc.** Licencia: **MIT** (`LICENSE`, `license` en `Cargo.toml` y `package.json`,
> `bundle.license` en `tauri.conf.json`). Canales de paquetes: [`distribution.md`](../distribution.md), firma en macOS
> paso a paso: [`macos-signing.md`](../macos-signing.md).

## Versión — una sola fuente

| Archivo | Versión |
|---|---|
| `package.json` | **Fuente** (`"version"`) |
| `src-tauri/tauri.conf.json` | `"version": "../package.json"` — Tauri la lee directamente (app, paquetes, Acerca de) |
| `src-tauri/Cargo.toml`, `Cargo.lock` | Copia, actualizada por `scripts/version.mjs` |

```bash
pnpm version:set 0.2.0      # actualiza package.json, Cargo.toml, Cargo.lock (sin commit ni tag)
pnpm version:check          # parte de `pnpm check` y de la CI; el test de Rust en `about.rs` comprueba lo mismo
```

La versión aparece en **Acerca de Schema Commander** (acción `SHOW_ABOUT`: menú Ayuda, o menú de la app en macOS) junto
con el tipo de compilación, plataforma, versión de Tauri y de WebView. «Copiar diagnóstico» coloca esas líneas en el
portapapeles para informes de error — sin rutas, sin conexiones, sin datos del usuario.

## Proceso de lanzamiento (lista de comprobación)

1. `main` está en verde (CI correcta en los tres sistemas).
2. `pnpm version:set X.Y.Z`, `pnpm notices` (si cambiaron dependencias), `pnpm check`, commit `chore: release X.Y.Z`.
3. Notas: `pnpm release:notes` (Conventional Commits desde la última etiqueta, agrupados: Breaking, Features, Fixes,
   Performance, Docs; `chore`/`test`/`ci` omitidos).
4. Subir etiqueta `vX.Y.Z` **o** ejecutar Actions → Release → Run workflow. El flujo verifica que etiqueta y versión
   coincidan, compila en los tres sistemas y crea un **borrador**; un último trabajo adjunta `SHA256SUMS.txt` con las
   sumas de verificación de todos los paquetes.
5. Instalar y abrir los paquetes del borrador en un equipo por sistema (ver «Verificación»), pegar las notas y publicar
   el borrador.

## Paquetes por sistema (`tauri.conf.json` → `bundle`)

| Sistema | Paquetes | Ajustes |
|---|---|---|
| macOS | `.app`, `.dmg` (universal: Apple Silicon + Intel) | `minimumSystemVersion` 12.0, `hardenedRuntime`, categoría `DeveloperTool` |
| Windows | `.msi` (WiX), `-setup.exe` (NSIS) | NSIS `installMode: currentUser` (sin derechos de administrador), inglés/alemán; WebView2 vía bootstrapper |
| Linux | `.deb`, `.rpm`, `.AppImage` | Dependencias (`libwebkit2gtk-4.1-0`, `libgtk-3-0`) añadidas por Tauri |

Cada paquete incluye `THIRD-PARTY-NOTICES.txt` (`bundle.resources`); el diálogo Acerca de lo muestra.

## Firma de código (preparada, **no configurada**)

Desde el Prompt 048 el flujo compila el sidecar MCP antes de empaquetar (`node scripts/mcp-sidecar.mjs`, universal en
macOS) y lo incluye mediante `--config src-tauri/tauri.sidecar.conf.json` como `externalBin` junto a la app. En local
ocurre igual: primero el script y luego `pnpm tauri build --config src-tauri/tauri.sidecar.conf.json`. Aún no probado
con un paquete real. En macOS el sidecar debe firmarse junto con la app (Tauri firma `externalBin`).

Sin secretos, `release.yml` genera paquetes **sin firmar**: macOS avisa con Gatekeeper (clic derecho → Abrir) y Windows
con SmartScreen. Los secretos viven únicamente en los secretos del repositorio, nunca en un archivo.

### macOS — Developer ID y notarización

| Secreto | Contenido |
|---|---|
| `APPLE_CERTIFICATE` | `.p12` del certificado «Developer ID Application» en base64 (`base64 -i cert.p12`) |
| `APPLE_CERTIFICATE_PASSWORD` | Contraseña del `.p12` |
| `APPLE_SIGNING_IDENTITY` | p. ej. `Developer ID Application: Name (TEAMID)` |
| `APPLE_API_ISSUER`, `APPLE_API_KEY`, `APPLE_API_PRIVATE_KEY` | Clave API de App Store Connect para notarización (recomendado): Issuer ID, Key ID y contenido del `.p8` |
| `APPLE_ID`, `APPLE_PASSWORD`, `APPLE_TEAM_ID` | Alternativa: Apple ID, contraseña específica de app y Team ID |

Tauri firma con Hardened Runtime y envía a notarización en cuanto se configuran estos datos.

**Entitlements:** ninguno definido. La app no tiene sandbox; JavaScript y **WebAssembly** (el motor del editor en un
Worker) corren en el proceso WebContent de WKWebView, que cuenta con los permisos JIT de Apple — según nuestro
entendimiento, el proceso principal no necesita `com.apple.security.cs.allow-jit`. **No verificado:** aún no ha existido
ningún paquete firmado y notarizado (sin certificado). Primer punto de prueba al configurarlo: abrir el editor, escribir
y ejecutar una consulta. Si el Worker falla, el lugar a ajustar es `bundle.macOS.entitlements` (`macos-signing.md`).

**Llavero:** Las contraseñas de las conexiones se guardan en el llavero del sistema. macOS vincula el acceso a la firma
de código — una compilación sin firmar pregunta una vez tras cada recompilación, mientras que una firma Developer ID
conserva el permiso entre actualizaciones.

### Windows — Firma de código

| Secreto | Contenido |
|---|---|
| `WINDOWS_CERTIFICATE` | `.pfx`, en base64 |
| `WINDOWS_CERTIFICATE_PASSWORD` | Contraseña del `.pfx` |

El flujo importa el certificado y establece `bundle.windows.certificateThumbprint`; Tauri firma `.exe`, `.msi` y el
instalador NSIS. Las claves OV/EV recientes suelen residir en hardware o HSM — en tal caso usar
`bundle.windows.signCommand` (p. ej. Azure Trusted Signing). Decisión abierta (coste).

### Linux

Sin firma. `SHA256SUMS.txt` acompaña al lanzamiento.

## Buscar actualizaciones (sin instalación)

*Ayuda → Buscar actualizaciones …* consulta a GitHub por el último lanzamiento publicado
(`api.github.com/repos/krocon/schema-commander/releases/latest`) y lo compara con la versión actual
(`src-tauri/src/update.rs`). Si es más reciente, el diálogo muestra versión, fecha y notas y abre a petición la página
del lanzamiento en el navegador — no descarga ni instala nada. Al arrancar la app comprueba automáticamente como máximo
una vez al día (ajuste *General → Buscar actualizaciones al iniciar*, activado por defecto); una versión más nueva solo
aparece como botón en la barra de estado y «Omitir esta versión» la oculta.

- No se envía nada del usuario: sin identificador, versión ni plataforma — solo la consulta en sí.
- GitHub omite borradores y prelanzamientos en `latest`; la app tampoco los ofrece aunque una respuesta los mencione.
  **Mientras no haya un lanzamiento publicado (solo borradores), GitHub responde 404** y el diálogo indica que aún no
  existe ninguno.
- La etiqueta de un lanzamiento debe ser una versión (`vX.Y.Z`); de lo contrario la respuesta se considera ilegible.

## Autoactualización (`tauri-plugin-updater`) — evaluada, **no adoptada**

| Punto | Evaluación |
|---|---|
| Beneficio | Actualizaciones sin volver a descargar en Windows, macOS y AppImage (`.deb`/`.rpm`: gestor de paquetes) |
| Requisitos | Par de claves propio (`pnpm tauri signer generate`): clave pública en `tauri.conf.json` (`plugins.updater.pubkey`), privada en el secreto `TAURI_SIGNING_PRIVATE_KEY` (+ `_PASSWORD`); `bundle.createUpdaterArtifacts: true`; endpoint `latest.json` de GitHub Releases (generado por `tauri-action`) |
| Seguridad | Verificación de firma en el plugin; una capability adicional (`updater:default`). **Perder la clave privada impide actualizar para siempre las versiones instaladas** — pertenece a Marc, nunca a este repositorio |
| macOS | Solo tiene sentido con una app firmada y notarizada |
| Decisión | **Ahora no.** Sin par de claves, sin firma y sin un primer lanzamiento público sería una dependencia inerte e imposible de probar. Los puntos de integración están preparados (comentados en `release.yml`) |

Cómo activarlo cuando llegue el momento: generar y custodiar el par de claves; añadir `tauri-plugin-updater` (justificar
en `architecture.md`), añadir `updater:default` a la capability; el ajuste «Buscar actualizaciones al iniciar» y la
acción «Buscar actualizaciones» ya existen (arriba) y pasarán a llamar al actualizador; las actualizaciones halladas se
**anuncian** (versión, notas, «Instalar ahora»/«Más tarde»), nunca se instalan en silencio; canal «stable» = solo
lanzamientos publicados (borradores y prelanzamientos excluidos).

## Avisos de licencias de terceros

`THIRD-PARTY-NOTICES.txt` en la raíz, generado con `pnpm notices` (`scripts/notices.mjs`, sin herramientas extra): los
textos de licencia de todos los componentes entregados — crates de Rust en dependencias normales de todas las
plataformas destino (`cargo metadata`, cota superior) y paquetes npm de producción (`pnpm licenses list --prod`),
incluido `editlicious-editor` con su propio `THIRD-PARTY-NOTICES.txt` para las crates de su WebAssembly. Los textos
idénticos se agrupan una sola vez con sus componentes; las crates sin archivo de licencia reciben el texto estándar de
una licencia ofrecida. `pnpm check`, la CI y el flujo de lanzamiento verifican mediante `pnpm notices:check` que el
archivo coincide con las dependencias — tras cualquier cambio en `Cargo.lock` o `pnpm-lock.yaml`, ejecutar
`pnpm notices`.

Estado en 034: casi todo es MIT, Apache-2.0, BSD, ISC, Zlib o Unicode. **MPL-2.0** en `cssparser`, `cssparser-macros`,
`dtoa-short`, `selectors` (manejo HTML de Tauri) y `option-ext` (vía `dirs`): copyleft por archivo; usado sin cambios
basta la mención con enlace al origen. **BSL-1.0** (`clipboard-win`, `error-code`) solo exige el texto en
redistribuciones de código fuente; esas crates no incluyen archivo de licencia y aparecen en la lista «sin archivo de
licencia».

## Verificación (aceptación)

| Sistema | Qué comprobar | Estado 034 |
|---|---|---|
| macOS | Abrir `.dmg`, arrastrar la app a Aplicaciones, iniciar (sin firmar: clic derecho → Abrir); escribir en el editor, ejecutar una consulta, comprobar Acerca de; eliminar la app | **abierto** — aún no se ha compilado paquete ni creado etiqueta |
| Windows | Instalar `-setup.exe` sin administrador, iniciar, desinstalar; repetir con `.msi` | **abierto** |
| Linux | Instalar `.deb` (`apt install ./…deb`), iniciar, desinstalar; ejecutar AppImage | **abierto** |

El flujo en sí nunca se ha ejecutado todavía: deriva del de `files-and-folders-tauri`, donde genera paquetes; aquí
espera la primera etiqueta.
