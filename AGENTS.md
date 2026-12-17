<!-- graphicle:start (added by graphicle setup; graphicle disconnect removes it) -->
## Graphicle
Use the `graphicle` MCP server for where or how something works, for questions across files or history, and before changing unfamiliar code: `recall_project` or `query_graph` with the question, then `get_node` and `get_neighbors` for one symbol; answers cite file and lines. For an exact identifier you already know, grep is enough.
Without the server, run `graphicle context "<question>"` in a terminal.
<!-- graphicle:end -->

# Natively development instructions

Imported from the upstream CLAUDE.md (condensed) after deleting that file. Natively is a production Electron application supporting both macOS and Windows. Every implementation, bug fix, refactor, dependency update, configuration change, build change, and architectural decision must preserve correct behavior on both operating systems.

## Graph tools in this workspace

The upstream `code-review-graph` MCP tools (`*_tool` suffix) are NOT connected here; the graphicle MCP server replaces them. Use it for exploration (recall_project / query_graph), callers/callees/imports/tests (get_neighbors, query_graph), impact (get_neighbors, `graphicle graph affected`), change review (`graphicle review`, re-query after edits), architecture (god_nodes, get_community, `graphicle graph cycles`). When you already know the file or region, read it directly. Before editing, know where the behavior lives, what depends on it, its macOS and Windows implementations, and covering tests; after editing, review the change set and re-check impact if the implementation changed materially.

## Cross-platform contract

### Non-negotiable requirement

Never design, implement, or approve a solution based solely on the OS currently running the agent. A change is incomplete until its impact on both platforms has been investigated. Never claim functionality works on both platforms unless executed on both, or covered by reliable automated tests exercising both platform branches. Distinguish code review, automated testing, simulated platform testing, and physical execution.

### Required platform investigation

Before editing cross-platform-sensitive code, search the graph and codebase for: `process.platform`, `darwin`, `win32`, `isMac`, `isMacOS`, `isWindows`, platform adapters, native helpers, Windows executables, macOS helper applications, platform-specific package scripts, Electron Builder configuration, signing/packaging configuration, platform-specific tests, and existing feature implementations for the other OS. Do not create a new implementation until the corresponding other-platform implementation has been located and reviewed. When one platform has no implementation, state that it is missing rather than silently applying the current platform's behavior.

### Cross-platform-sensitive areas

Assume platform behavior differs until verified otherwise for: Electron windows, transparent overlays, window focus, click-through, always-on-top, fullscreen, virtual desktops/Spaces, taskbar/Dock, tray/menu-bar, global shortcuts, keyboard modifiers, clipboard, screenshots, screen capture, display enumeration, microphone/speaker/system-audio capture, audio devices, native Node modules, native executables, child processes, process termination, filesystem paths, temp/user-data/cache directories, environment variables, secure storage, Keychain, Windows Credential Manager, permissions, privacy prompts, auto-updates, application lifecycle, installers, code signing, notarization, packaging, IPC, startup/shutdown behavior, deep linking, protocol registration.

### Shared and platform-specific architecture

Shared business logic stays platform-independent; OS integrations sit behind explicit adapters:

```text
feature/index.ts  feature/types.ts  feature/shared.ts  feature/macos.ts  feature/windows.ts
```

or `feature.shared.ts` / `feature.darwin.ts` / `feature.win32.ts`. Prefer an adapter interface (`initialize()`, `dispose()`). Avoid scattering `process.platform` checks; do not duplicate whole features for a small integration; do not force both platforms through one implementation merely to avoid platform files; do not silently route an unsupported platform through another's implementation. Use exhaustive handling:

```ts
switch (process.platform) {
  case "darwin": return createMacOSAdapter();
  case "win32": return createWindowsAdapter();
  default: throw new Error(`Unsupported platform: ${process.platform}`);
}
```

### Preserve the other platform

When changing a platform-specific implementation: locate the other platform's counterpart; determine whether shared interfaces/contracts/return values change; check callers and dependents through the graph; update both when the shared contract changes; preserve working behavior on the platform that cannot be executed now; add tests detecting contract drift. Never remove or rewrite one platform's behavior just because the other can be executed. When uncertain, make the smallest isolated change and document what still requires physical verification.

### Filesystem and paths

Never hardcode OS-specific paths in shared code (avoid `/tmp`, `/Applications`, `~/Library`, `C:\Program Files`, `%APPDATA%`). Use `node:path`, `path.join/resolve`, `node:os`, `os.tmpdir()`, Electron `app.getPath()`, `process.resourcesPath`. No manual string concatenation. Account for drive letters, slash differences, spaces, Unicode, case-sensitive vs insensitive filesystems, Windows file locking, long paths, packaged vs development paths, ASAR packaging, executable extensions. A path valid in development is not necessarily valid packaged.

### Shell commands and scripts

No Unix-only commands in shared package scripts or runtime code. Do not assume Bash, Zsh, `/bin/sh`, `rm`, `cp`, `mv`, `grep`, `sed`, `chmod`, `kill`, `pkill`, `which`; do not assume PowerShell or Command Prompt syntax works on macOS. Prefer Node.js APIs or cross-platform libraries for copying, deleting, creating directories, moving, finding executables, running builds, terminating processes. When a platform command is unavoidable: explicit macOS and Windows paths; pass arguments as arrays; avoid shell interpolation; quote paths safely; test paths with spaces; handle executable extensions; handle process termination separately; document why a Node.js solution was unsuitable. Unix signals are not the only shutdown mechanism for Windows processes.

### Electron behavior

Treat Electron APIs as potentially platform-specific even when the same API exists on both. Review both platforms for: `BrowserWindow`, transparency, focusability, `setIgnoreMouseEvents`, `setAlwaysOnTop`, `setVisibleOnAllWorkspaces`, `setContentProtection`, `showInactive`, bounds, display scaling/DPI, fullscreen, global shortcuts, tray, application menus, Dock, taskbar, lifecycle events, quit/close handling, single-instance locking, screen-capture sources, native themes, notifications. macOS window levels do not map directly to Windows always-on-top; Spaces do not map directly to virtual desktops; transparent-window, focus and click-through behavior is not identical. Use `CommandOrControl` for equivalent shortcuts; explicit Command/Option/Control/Alt only when intentionally platform-specific.

### Audio and capture behavior

Before changing microphone, speaker, system-audio, screen-capture or device-selection behavior: locate the complete macOS pipeline and the complete Windows pipeline; identify shared interfaces and state; inspect native helpers and child processes; inspect device and permission handling; inspect cleanup and reconnection; inspect packaged resource paths; review tests and diagnostics for both platforms. Do not assume macOS audio APIs, permissions, device IDs, loopback capture or process behavior apply to Windows, nor that Windows WASAPI, loopback, device IDs or helper behavior apply to macOS. Changes to shared audio state must be checked against both pipelines.

### Permissions and secure storage

Treat them as separate implementations. macOS: Keychain, microphone permission, Screen Recording permission, Accessibility permission, Apple Events, code-signing entitlements, Hardened Runtime. Windows: Credential Manager or DPAPI, microphone privacy settings, screen-capture restrictions, antivirus/SmartScreen, installer permissions, UAC, executable signing. Do not show one platform's troubleshooting on the other; secure-storage errors do not share causes or remedies.

### Native dependencies and helpers

Before changing a native module, executable or helper process verify: macOS support, Windows support, CPU architecture, Electron ABI compatibility, rebuild requirements, development loading, packaged loading, ASAR unpacking, executable extension, file permissions, code-signing requirements, notarization implications, Windows signing implications, installer inclusion, process startup/shutdown, crash handling, update compatibility. A dependency that installs on the current OS is not automatically safe for the other. Do not upgrade a native dependency without investigating platform support and packaged behavior.

### Dependencies

Before adding or replacing a package: verify both-OS support; check native bindings; Electron compatibility; bundler/packaging implications; optional platform packages; OS-specific install scripts; prefer existing project dependencies. Do not replace a cross-platform solution with a platform-specific package without a justified architecture decision.

### Testing requirements

For every cross-platform-sensitive change: define expected macOS and Windows behavior; add or update tests for both branches; run type checking, linting, relevant unit and integration tests; run packaging/build validation where practical; validate the current OS physically where practical; state what was not physically tested. Make platform detection injectable:

```ts
function createFeature(platform: NodeJS.Platform) {
  if (platform === "darwin") return createMacOSFeature();
  if (platform === "win32") return createWindowsFeature();
  throw new Error(`Unsupported platform: ${platform}`);
}
```

Tests must explicitly exercise `createFeature("darwin")` and `createFeature("win32")`; do not mutate `process.platform`; a suite covering only the current branch is insufficient for shared code with platform conditions.

### Agent UI testing via CDP

Agents test renderer UI with agent-browser over CDP, not computer use. Before first use in a session run `agent-browser skills get core` and `agent-browser skills get electron`. Start an isolated instance per worktree with `npm run dev:agent` (a Node launcher, no shell scripts, must work on macOS and Windows). It must, only when `!app.isPackaged`: pick a free CDP port (never 9222/9229); write a gitignored `./agent-browser.json` with that port as `cdp` and a worktree session id (`agent-browser session id --scope worktree --prefix natively`) as `session`; set userData to a worktree-local dir; skip the single-instance lock; use a per-worktree renderer dev server port.

Then from the worktree root: `agent-browser tab` (ids like t1, t2); `agent-browser tab <id-or-label>`; `agent-browser snapshot -i`; `agent-browser console`; `agent-browser errors`; `agent-browser network requests`. Re-snapshot after every UI change; refs go stale.

Every window loads the same entry with a different `?window=`, and names mislead: `?window=settings` is SettingsPopup (the small quick-toggles panel: Detectable / Fast Response / Transcript), NOT the Settings panel. The Settings panel lives in the LAUNCHER window; `settings:open-tab` messages the launcher. Reach a settings tab via `agent-browser tab <launcher target>` then `agent-browser eval "window.electronAPI.openSettingsTab('ai-providers')"`. Tab ids are SETTINGS_NAV_ORDER in src/components/SettingsOverlay.tsx (general, plans, ai-providers, retrieval, audio, overlay, calendar, keybinds, phone-mirror, connections, intelligence, help, about). Confirm the document with `agent-browser eval "location.search"` before trusting a snapshot; a wrong-window snapshot looks like broken UI, not a wrong target. After the app exits, agent-browser.json holds a dead port: "All CDP discovery methods failed" means the app is gone, not that the harness broke.

Never use `--auto-connect`. Stop the app through the launcher, not `agent-browser close`. Never enable the debugging port in packaged builds. Scope: renderer DOM, console and network only; main process, IPC, native audio/capture, shortcuts, window levels, click-through and permissions still require physical macOS and Windows verification.

### Build and packaging validation

When a change affects build or packaging configuration, inspect both the macOS and Windows configurations: Electron Builder targets, included files, extra resources, ASAR unpack patterns, native modules, helper binaries, icons, entitlements, signing, notarization, NSIS configuration, auto-update artifacts, publish configuration, architecture targets, environment variables, CI workflows. A successful development-mode run is not proof the packaged app works; a macOS package is not proof the Windows installer builds; a Windows package is not proof macOS signs or notarizes.

### CI expectations

Cross-platform-sensitive changes should be validated through a CI matrix with both `macos-latest` and `windows-latest` unless the limitation is intentional and documented. Platform-specific jobs may remain separate when signing secrets, notarization, installers, native helpers or hardware requirements differ.

### Required completion report

Report: change summary (files changed, behavior changed, shared modules affected, platform-specific modules affected); cross-platform analysis (expected macOS and Windows behavior, existing implementations reviewed, affected flows, impact radius, potential regressions); validation using these exact categories when applicable: `Tested physically on macOS`, `Tested physically on Windows`, `Covered by automated macOS branch tests`, `Covered by automated Windows branch tests`, `Build validated on macOS`, `Build validated on Windows`, `Reviewed but not executed on macOS`, `Reviewed but not executed on Windows`, `Requires physical macOS verification`, `Requires physical Windows verification`. Never use "cross-platform verified" when only one platform was physically tested. List commands actually run, not merely recommended. State remaining risks.

### Stop conditions

Do not declare complete when: only the current OS was considered; the other platform's counterpart was not reviewed; a shared interface changed without checking both implementations; a Unix-only or Windows-only command entered a shared workflow; a platform-sensitive change has no validation strategy; the current platform succeeds but the other branch is broken or missing; platform behavior is guessed and presented as verified; existing other-platform behavior was removed without evidence of obsolescence; a native dependency changed without checking both platforms; packaging changes were validated only in development mode; tests cover only the current platform branch. When physical verification on the other OS is unavailable: preserve its implementation, review affected code and contracts, add automated platform-branch tests where possible, avoid broad speculative rewrites, and explicitly mark the remaining physical verification requirement.

### Core principle

The operating system running the agent is an execution environment, not the scope of the product. Every change must be designed for Natively's complete supported platform surface: macOS and Windows.