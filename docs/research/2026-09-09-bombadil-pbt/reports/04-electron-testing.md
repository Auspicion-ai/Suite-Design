# Property-Based / Live-Browser Testing of Electron Applications

**Report ID:** `04-electron-testing`
**Research thread:** `2026-09-09-bombadil-pbt`
**Date:** 2026-09-09
**Focus (F4):** How to apply **Bombadil-style live-browser property-based testing (PBT)** to Electron applications — the suite's web/Electron shell (base = Provident-Electron, Layer 1) and Astrographer (an Electron shell). Covers (a) the Electron testing landscape (Playwright's Electron support via `electron.launch`, WebdriverIO, deprecated Spectron, Mocha/Jest unit testing); (b) what an Electron app is internally (Chromium renderer + main process) and what a live-browser explorer actually observes (renderer DOM, CDP, console); (c) PBT in Electron (invariants over state transitions, UI-action fuzzing, temporal properties for notifications/async IPC, and the D4 GUI⨯MCP parity surface); (d) local-first/testability tradeoffs (D2) and how to run a deterministic layered test; (e) feasibility of a Bombadil-style tool or wiring Bombadil/Playwright into an Electron shell.
**Grounded against:** live web sources as of 2026-09-09 (Playwright Electron + ElectronApplication API docs, Electron's own automated-testing / IPC / notification tutorials, Spectron deprecation announcement, WebdriverIO electron-service docs, Bombadil Manual action-generators + how-it-works pages, fast-check model-based-testing docs + fast-check-frontend example, electron-mcp / electromcp projects, Electron fuzzing research — replicafuzz, Buzz to Boom arXiv, V8-inspector "looting Electron" write-up).
**Suite context:** Auspicion Suite top-level architecture repo (planning-only — no tool source here; tool-change leads map to `docs/defects.md` + `docs/HANDOFF.md`). Constraints D1–D4 apply; this report emphasizes **D2 (local-first, deterministic, self-hosted testing)** and **D4 (MCP⨯GUI parity as a property-checkable invariant)**. Companion reports in this thread: `01-pbt-design-workflow`, `02-live-browser-exploration`, `03-web-pbt-tool-landscape`.

---

## Summary

**Everything Bombadil-style PBT needs for a web app carries over to an Electron app's renderer, provided you drive the two-process reality correctly.** An Electron app is *not a web page* — it is a **main (Node.js) process plus one or more Chromium renderer processes**, connected by IPC. A live-browser explorer (Playwright's `electron.launch`, WebdriverIO's electron-service, or Bombadil/Chromium) sees the **renderer as a normal Chromium page** (DOM, console, CDP, network) but must reach the **main process through a dedicated bridge** (`electronApp.mainProcess.evaluate(...)` in Playwright). The good news for PBT: the **renderer DOM is a first-class, well-supported target** — so the entire test vocabulary in reports `01`–`03` (extractor → weighted action generator → invariant/temporal/state-machine properties → shrink) applies *unchanged* to the renderer layer; the D4 parity surface lives there; and the main process is a new state-holder that must be modeled and re-checked alongside the renderer model.

The landscape verdict mirrors `03`: **Playwright's Electron support is the current anchor** (Spectron is deprecated; WebdriverIO electron-service is a maintained alternative with the same two-process idea). The recommended composition for the suite is **Playwright `electron.launch` + fast-check model-based commands**, where each fast-check command performs a renderer action via a Playwright `Page` (or `window()`), reads renderer state into the `real` model, and **also reads main-process state via `electronApp.mainProcess.evaluate`** so the invariant/state machine covers the whole app — this gives Bombadil's three property classes plus shrinking, all self-hosted (D2) and MIT (D1). Bombadil itself remains **feasible but immature** for Electron specifically because it is a web-oriented tool (no native login/setup hooks, no main-process bridge in its public browser API as of v0.7.3); wiring it in means pointing it at the renderer origin and shimming the main-process state as an extra extractor.

Three concrete, suite-relevant ideas:

- **The D4 parity harness IS a property test.** Model a single "reference app state" once; generate actions against the live GUI and against the live MCP endpoint; assert **agreement** (same resulting state, no uncaught errors). This turns the D4 GUI⨯MCP parity non-negotiable into a checkable invariant of the property loop — the single most valuable Electron-specific application for this suite.
- **Temporal properties are where Electron differs from pure-web** (async IPC resolution, notification lifecycles, window open/close) and where Bombadil's sliding-window/guarantee operators or hand-written awaits in fast-check predicates earn their keep; `notification` and `ipc` are real, testable surfaces.
- **Deterministic layered testing (D2)** is very achievable in Electron: drive the renderer through real Chromium at the top layer, but seed/hoist the main-process side effects (IPC handlers, file/doc-store access) so the same action sequence replays to the same state — this is the "deterministic system testing in layers" Bombadil lists as a roadmap feature, and Electron's two-process split gives you the layer boundary for free.

---

## (a) The Electron testing landscape

### 1. Playwright's native Electron support — the anchor

Playwright's `@playwright/test` and Playwright library expose a first-class Electron driver: `const electronApp = await electron.launch({ args: ['.'] })` ([Electron | Playwright](https://playwright.dev/docs/api/class-electron)). `electron.launch` returns an [`ElectronApplication`](https://playwright.dev/docs/api/class-electronapplication) with:

- `application.firstWindow()` — the first renderer `Page`.
- `application.window(page)` / the `application.on('window')` event — track *multiple* windows (important for Astrographer/Emerald multi-window shells and for test windows).
- `application.mainProcess.evaluate(({ ... }) => /* main-process code */)` — run arbitrary code **in the main process** and return a serializable result (the bridge PBT needs for main-process state).
- `application.evaluate(...)` — evaluate in the main process with access to its modules.
- `application.close()` — clean teardown, the "cleanup hook" Bombadil's setup/cleanup gap would otherwise leave you to hand-roll.

Launch accepts normal Playwright `args`/`env`/`cwd`, plus Electron-specific options: `executablePath` (a test binary), `timeout`, and critically **`mockElectronMainProcessArguments`** — a boolean that, when `true`, runs the main process with the renderer/arguments mocked so it does not try to become a real windowed app; this is the standard trick for making Electron tests headless/deterministic in CI. `electron.launch` also returns a CDP-friendly handle so `page.context().newCDPSession(page)` can drive DevTools Protocol directly against the renderer.

**PBT fit:** this is the ideal PBT host. `electronApp` gives you (1) renderer `Page`s for the DOM/console side, (2) a `mainProcess.evaluate` bridge for the Node side, and (3) lifecycle control (launch per property run, close for cleanup) — the full two-process surface needed for invariant/state-machine/temporal loops. Combined with fast-check's model-based commands (see §(c)), each command performs a renderer action and reads both renderer + main-process state into the `real` model.

- [Electron | Playwright](https://playwright.dev/docs/api/class-electron)
- [ElectronApplication | Playwright](https://playwright.dev/docs/api/class-electronapplication)
- Playwright source for the Electron driver: `packages/playwright-core/src/server/electron/electron.ts` ([github](https://github.com/microsoft/playwright/blob/main/packages/playwright-core/src/server/electron/electron.ts))
- Best-practice notes on launch issues and mocking dialogs: [currents-dev/playwright-best-practices-skill: testing-patterns/electron.md](https://github.com/currents-dev/playwright-best-practices-skill/blob/HEAD/testing-patterns/electron.md), [runebook — electron.launch](https://runebook.dev/en/docs/playwright/api/class-electron/electron-launch)

### 2. WebdriverIO electron-service — the maintained alternative

WebdriverIO ships an official [`electron-service`](https://github.com/webdriverio-community/wdio-electron-service) (and the newer `@wdio/electron-service` in the `webdriverio/desktop-mobile-testing` monorepo). It has the same mental model as Playwright: launch a real Electron binary in CI/headless, drive the renderer via WebdriverIO's browser commands, and access the **main/Node process** through a dedicated bridge (`electron.` APIs). Notable features relevant to PBT:

- **Mocking APIs**: it can mock Electron APIs in the main process and renderer (`docs/electron-apis/mocking-apis.md`), and override app/command-line behavior per-test (`docs/configuration/service-configuration.md`).
- **Browser-mode** docs cover headless/CI launch (`docs/browser-mode.md`).
- Its **agent skill** (agents-inc desktop-testing-electron) documents mocking dialogs and IPC, showing this is a live, actively-maintained path.

**PBT fit:** viable and comparable to Playwright for the two-process bridge, but the fast-check model-based integration is less documented than the Playwright examples, and the ecosystem's PBT examples (fast-check-frontend, model_based_testing_with_playwright) are Playwright-centric. Recommend as a **secondary/portable option**, not the primary.

- [@wdio/electron-service](https://www.npmjs.com/package/@wdio/electron-service) and [README](https://github.com/webdriverio-community/wdio-electron-service/blob/main/README.md)
- [wdio-electron-service: docs/electron-apis/accessing-apis.md](https://github.com/webdriverio-community/wdio-electron-service/blob/main/docs/electron-apis/accessing-apis.md), [mocking-apis.md](https://github.com/webdriverio-community/wdio-electron-service/blob/main/docs/electron-apis/mocking-apis.md)
- [webdriverio/desktop-mobile: electron-service README + browser-mode.md](https://github.com/webdriverio/desktop-mobile/blob/main/packages/electron-service/docs/browser-mode.md)
- [agents-inc/skills: desktop-testing-electron SKILL.md](https://github.com/agents-inc/skills/blob/main/dist/plugins/desktop-testing-electron/skills/desktop-testing-electron/SKILL.md)

### 3. Spectron — deprecated; note the transition

**Spectron (electron-userland/spectron) is deprecated.** The maintainers announced deprecation in [Issue #1045 — Spectron: Deprecation Announcement](https://github.com/electron-userland/spectron/issues/1045) and have been **looking for maintainers/contributors** ([Issue #896](https://github.com/electron-userland/spectron/issues/896)). Electron's own `docs/tutorial/automated-testing.md` ([github](https://github.com/electron/electron/blob/main/docs/tutorial/automated-testing.md)) now points to the community standard: **Playwright or WebdriverIO**, having retired the recommendation to Spectron. This matters for the suite because any legacy Spectron-based test harness is now a migration liability; new Electron test infrastructure for Provident-Electron/Astrographer should standardize on **Playwright (primary) or WebdriverIO electron-service (secondary)** and treat Spectron as a "do not adopt" item to note in `docs/decisions.md`/`docs/pending.md`.

- [Spectron on GitHub (electron-userland/spectron)](https://github.com/electron-userland/spectron/) — deprecated
- [Electron: docs/tutorial/automated-testing.md](https://github.com/electron/electron/blob/main/docs/tutorial/automated-testing.md)

### 4. Mocha/Jest unit testing of the two processes

Layer-1 unit/component tests (Mocha/Jest/Vitest) target the two process types separately — Electron's own docs distinguish **main-process** and **renderer-process** testing:

- **Renderer-process unit tests** (Jest + jsdom or real Chromium) exercise React/Provident UI components, reducers, state machines, and the DOM-facing business logic — where most of the fast-check **pure** invariants (value-level properties on reducers, selectors, graph operations) belong, run fast and shrink well. Example guidance: [renderer-process-unit-tests.md](https://github.com/trae-op/electron-modular-boilerplate/blob/v0.1.6/docs/renderer-process-unit-tests.md).
- **Main-process unit tests** mock `ipcMain`/`BrowserWindow`/`app` and test the Node/backend handlers in isolation — e.g. `electron-mock-ipc` ([h3poteto/electron-mock-ipc](https://github.com/h3poteto/electron-mock-ipc)) lets you assert IPC handlers without a real window. Guidance: [main-process-modular-unit-tests.md](https://github.com/trae-op/electron-modular-boilerplate/blob/ac7db2b23134f6f5611e973752cc4e3bdfc1b924/docs/main-process-modular-unit-tests.md), plus a good round-up at [Emad Ibrahim — Testing Electron Apps](https://emadibrahim.com/electron-guide/testing).

**Layering recommendation (ties to §(d)):** use these unit/component tests as the *bottom* deterministic layer (pure model invariants in fast-check), reserve **live-browser PBT (Playwright `electron.launch` + fast-check)** for the *top* integration layer that needs a real Chromium renderer and main process. This mirrors report `03`'s "fast-check for logic, Playwright for driving" split, applied to the Electron two-process structure.

---

## (b) What an Electron app is, and what a live-browser explorer sees

### Internals: main process + Chromium renderer + IPC

- **Main process**: a full Node.js runtime (`app`, `BrowserWindow`, `ipcMain`). Owns the OS window lifecycle, native menus/dialogs/notifications, file/doc-store access, and backend services.
- **Renderer processes**: one per `BrowserWindow` — a Chromium renderer with the DOM, web contents, `ipcRenderer`, and DevTools support. The renderer is where the UI state machine, the DOM you extract from, and the console you audit all live.
- **IPC**: `ipcMain`/`ipcRenderer` is the (often async) channel between them ([electron docs: tutorial/ipc.md](https://github.com/electron/electron/blob/main/docs/tutorial/ipc.md), [docs/api/ipc-renderer.md](https://github.com/electron/electron/blob/master/docs/api/ipc-renderer.md)). This is the *temporal/async* heart of an Electron app and the richest source of PBT temporal properties (see §(c)).
- Electron's own architecture doc ([ccorcos/electron-architecture](https://github.com/ccorcos/electron-architecture)) is a good external framing of this split.

### What a live-browser explorer actually sees

Driven via Playwright `electron.launch` (or WebdriverIO/Chromium CDP), the explorer observes:

- **Renderer DOM**: every rendered graph-node/document/panel in the Astrographer/Provident UI — a normal Chromium `Page`. This is Bombadil's extractor's main target (`extractors` lift structured state from the DOM: subtotals, errors, node counts).
- **CDP (DevTools Protocol)**: `newCDPSession(page)` gives DOM inspection, network, console, and can drive low-level input — the same surface a Bombadil-style tool (or gremlins-style chaos) would use for action generation. Note the *security* angle: an exposed V8 inspector/`--inspect` on a running Electron app is a well-known attack surface ([0day.gg — Looting Electron Apps Via The V8 Inspector](https://0day.gg/blog/looting-electron-apps/)) — a real constraint for always-on instrumentation (park: instrument only in test builds, never ship exposed inspector).
- **Console + page errors**: Playwright surfaces `console` messages and failed requests/pageerrors — Bombadil's "errors" channels (uncaught exceptions, logged warnings/errors in console).
- **Main-process state**: NOT visible as DOM — only reachable through `electronApp.mainProcess.evaluate(...)` (or WebdriverIO's electron-API bridge). A PBT harness that wants app-wide invariants must add a **main-process extractor** that serializes the app's Node-side state (open window count, IPC handler logs, doc-store snapshot hash) and merge it into the model alongside the DOM extractor.

**Implication for the suite:** because the renderer is a standard Chromium page, **all of report `02`'s live-browser exploration and report `03`'s tool fit apply to the renderer without modification**; the new work is (1) teaching the extractor/model to also read the main process, and (2) modeling IPC as a temporal/state-machine surface.

---

## (c) Property-based testing of Electron behavior

### PBT over app state transitions — the renderer as a state machine

Use fast-check **model-based testing** ([fast-check model-based-testing docs](https://fast-check.dev/advanced/model-based-testing.md)): a `model` holds abstract state (e.g. graph node/edge set for Astrographer, document slug set for Emerald, published-slate cache for Astral); a set of **commands** each carry an arbitrary + a `run(model)` that performs a real renderer action via Playwright and a `check`/model-update that asserts invariants. The runner executes random command sequences and re-checks invariants on model and real state after every step, shrinking the whole failing sequence. Public examples show this exact extractor→act→assert loop with real state (`fast-check-frontend` [mdubourg001/fast-check-frontend](https://github.com/mdubourg001/fast-check-frontend), [fast-check](https://fast-check.dev/) npm).

**Invariant checks:** "the graph editor always keeps ≥1 root node," "no stale reference edges after any doc update," "selected node is always a member of the graph," "modal open implies underlying panel non-editable." Bombadil's `always` operator is the same concept; fast-check expresses it inline in each command's `check`.

### Fuzzing UI actions — the weighted action tree over a live Electron renderer

The action space Bombadil's **action generators** produce (forward/back/scroll/click-on-clickables, weighted to favor the regions you care about — [Bombadil Manual 3.4.4 action-generators](https://antithesishq.github.io/bombadil/browser/3.4.4-action-generators.html)) maps directly to **Playwright actions performed on the renderer `Page`**: `page.goBack()/goForward()`, `page.mouse.wheel()`, `page.locator('a,button,[data-clickable]').click()`. In Electron the default set is the same HTML clickable set plus Electron-native chrome (window controls, menus, dialogs — reachable via the main-process bridge). This is also where **UI fuzzing as unknown-unknowns** fits: a gremlins-style random clicker or a directed state-machine walker over the renderer, with the uncaught-exception/console-error channels as the oracle.

### Temporal properties — notifications and async IPC (the Electron-specific surface)

Electron is async-rich, so **temporal properties** are the differentiator:

- **Notifications**: Electron's `Notification` API is a first-class surface ([electron docs/api/notification.md](https://github.com/electron/electron/blob/main/docs/api/notification.md)); the Bombadil *temporal* pattern "a notification appears and then disappears within 5 seconds" is directly testable — drive an action that should raise/clear a notification, then await the lifecycle with an assertion window (fast-check async predicate or a hand-written wait; Bombadil's guarantee/sliding-window are the sugar for exactly this). Electron even has history of "timeout never" notification fixes, confirming this is a real class of bug ([electron PR #36088 — pinning for timeout never notifications](https://github.com/electron/electron/pull/36088)).
- **Async IPC**: `ipcRenderer.invoke` → `ipcMain.handle` resolves asynchronously; a temporal property is "after dispatching IPC action X, the UI settles into state S within a bounded window and no spinner remains." Testing IPC async behavior is well-supported (electron IPC docs, `electron-mock-ipc`, and WebdriverIO's IPC mocking) — and **fuzzing IPC** is precisely where the recent research lands (see §(e) and the Buzz to Boom paper).

### D4 GUI⨯MCP parity as a checkable invariant — the suite's killer property

Constraint D4 requires each non-security feature be reachable through **both** the GUI and optional MCP endpoints. This is a natural *property*:

1. Define a **reference action** (e.g. "create a document," "push a graph," "delete a node") as a fast-check/model command.
2. Run it against the **live GUI** (Playwright renderer action) and, independently, against the **live MCP endpoint** (an MCP client tool call) from the same starting model state.
3. **Property/invariant**: both paths produce an equivalent resulting state (modulo the D4 security carve-out, which is GUI-only) and neither leaves uncaught errors.

This turns the D4 non-negotiable into a continuously-checkable invariant of the property loop — directly serving the suite's interconnection selling point *and* D4. The renderer DOM holds the GUI half of the state; an MCP client holds the MCP half; both feed the same model. (MCP server scaffolding exists in third-party projects — `electron-mcp` variants — useful reference models even if not directly adopted.)

- [kanishka-namdeo/electron-mcp](https://github.com/kanishka-namdeo/electron-mcp), [iamvinitk/electron-mcp](https://github.com/iamvinitk/electron-mcp), [laststance/electron-mcp-server](https://github.com/laststance/electron-mcp-server), [TheRealSeanDonahoe/electromcp](https://github.com/TheRealSeanDonahoe/electromcp)
- D4 reference: [docs/decisions.md — D4 MCP-GUI feature parity]

---

## (d) Local-first & testability tradeoffs (D2) — deterministic layered testing

### The D2 tension

Local-first (D2) is a *net win* for testability: a self-hosted Electron app with a **local doc-store / local RAG index / local webhost** has **no external cloud to mock** — the whole app (main process + renderer + local storage) runs on one machine, so a deterministic test can control every input. The tradeoff is the **two process types** and the **async IPC + filesystem + native surfaces** you must serialize to make a run reproducible. Where reports `02`/`03` warned about live-browser flakiness from network/DOM timing, the Electron-specific version adds **IPC race + main-process side-effect determinism**.

### A deterministic layered test

Bombadil lists "**deterministic system testing (run software in layers)**" as an upcoming feature; Electron gives you the layer boundary for free:

- **Layer L0 — pure model (no browser, no IPC):** run fast-check invariants/state-machine against pure functions — reducers, graph operations, selectors, and the MCP↔GUI equivalence as a *pure* assertion over serialized state. Fast, deterministic, shrinks perfectly. (Jest/Mocha + fast-check.)
- **Layer L1 — main process in isolation:** unit-test `ipcMain` handlers and backend services with `ipcMain`/`BrowserWindow` mocked (`electron-mock-ipc`), and with the **doc-store/RAG index pointed at a temp local dir or in-memory store**, seeded deterministically per run. Deterministic because there is no real window and no network.
- **Layer L2 — full app in Chromium:** Playwright `electron.launch` against a **test build** (test `executablePath`, `mockElectronMainProcessArguments` for headless/CI) with a **seeded local store** and **fixed action seed** so the same fast-check-generated action sequence replays to the same state. This is live-browser PBT at the top layer; the main-process extractor (`mainProcess.evaluate`) plus the renderer DOM feed one model.

The key deterministic hooks, all local and MIT:
- **Seeding** the local store/DB and the app's PRNG so runs are reproducible (local-first makes this trivial — no cloud state).
- **Fixed seeds** for fast-check command generation (fast-check supports seeded/`fc.assert` with reproducible runs via `seed`/`path`), and **shrink** to a minimal failing action sequence.
- **Deterministic main-process** via IPC mock/shim where main-side side effects are non-deterministic (timers, dialogs), and via `waitFor`/temporal assertions (not fixed sleeps) for async IPC.

This layered scheme satisfies D2 fully ("runs on your machine, no cloud"), and each layer is independently green/red — the whole point of the suite's gate process.

---

## (e) Feasibility of a Bombadil-style tool, or wiring Bombadil/Playwright into an Electron shell

### Feasibility verdict

**Feasible, with a clean recommended path that is NOT "adopt Bombadil for Electron today."**

- **Bombadil itself for Electron: feasible but immature.** Bombadil is a web-oriented live-browser PBT tool (MIT, v0.7.3 beta, Rust core + npm libs) whose browser manual covers extractor/action-generators/properties/default-actions ([Bombadil Manual](https://antithesishq.github.io/bombadil/browser/), [browser/1.2-how-it-works.html](https://antithesishq.github.io/bombadil/browser/1.2-how-it-works.html), [browser/3.3-default-properties-and-action-generators.html](https://antithesishq.github.io/bombadil/browser/3.3-default-properties-and-action-generators.html)). Because the Electron **renderer is a standard Chromium page**, Bombadil *can* be pointed at the renderer origin and its extractor/action/property loop will work on the UI. But per the source notes it is **still beta** (no login forms, no setup/cleanup forms) and, crucially, its public browser API has **no first-class main-process bridge** — you'd have to shim `electronApp.mainProcess` state in as an extra extractor, and you'd hand-roll setup/cleanup/teardown that Playwright gives you free. **Recommendation: keep Bombadil as a WATCH item (§ (c) of report `03`), not the primary Electron harness.**
- **Playwright + fast-check: the feasible "Bombadil-style" harness.** Building a Bombadil-style loop (extractor → weighted action generator → invariant/temporal/state-machine property → shrink → error channels) on **Playwright `electron.launch` + fast-check model-based** is straightforward, fully self-hosted (D2), and MIT (D1). This is the recommended primary path. Report `03`'s fast-check+Playwright baseline generalizes to Electron by adding the `mainProcess.evaluate` extractor and treating IPC as a temporal surface. Supporting tooling (WebdriverIO electron-service, `electron-mock-ipc`) exists for the alternative/main-process angle.
- **Electron-specific fuzzing research confirms the model is being actively explored.** Recent work shows Electron is an active target for **directed fuzzing**: *Buzz to Boom* ([arXiv 2607.20698](https://arxiv.org/html/2607.20698)) detects "message progression vulnerabilities" in Electron apps via segmented directed fuzzing over the message/IPC surface; **replicafuzz** ([Atomics-hub/replicafuzz](https://github.com/Atomics-hub/replicafuzz), [architecture.md](https://github.com/Atomics-hub/replicafuzz/blob/main/docs/architecture.md)) is an Electron/Chromium fuzzing harness. This reinforces that (i) the **IPC/channel surface** is the highest-value Electron fuzz target (the PBT temporal layer), and (ii) a Bombadil-style tool targeted at Electron is an *open, valuable* niche — meaning the suite could either build one (speculative) or adopt the Playwright+fast-check composition and revisit Bombadil as it matures.

### Recommended wiring for the suite (handoff candidates)

For the **Provident-Electron Layer-1 base + Astrographer Electron shell** specifically, the practical wiring is:

1. **Harness:** a thin suite-level helper that wraps `electron.launch` into a `launchApp(suiteTestSeed)` fixture (test build, seeded local store, `mockElectronMainProcessArguments` when headless) and returns `{ electronApp, window(page), modelBridge }`.
2. **Renderer model** via a fast-check model/commands + Playwright actions; **main-process model** via `mainProcess.evaluate` extractor merged into the same `real` state.
3. **D4 parity commands** that run each action through both the GUI locator and the MCP client and assert state equivalence (§ (c)).
4. **Temporal properties** as fast-check async predicates for notification lifecycles and async IPC settle; adopt Bombadil's guarantee/sliding-window vocabulary at spec level.
5. **Error channels:** pageerror + console error/warn captured after every generated action as the default property (uncaught exceptions, logged warnings/errors), per Bombadil's model.
6. Park Bombadil + Electron-specific fuzzing as **WATCH/pending** items (roadmap: Bombadil shrinks to beta, custom actions, deterministic layers; Electron fuzzing/IPC direction from Buzz-to-Boom lineage).

---

## Cross-references and conventions map

- Suite constraints: [docs/decisions.md](D1–D4); D4 MCP⨯GUI parity; D2 local-first. This repo is **planning-only** — PBT-tool *adoption* into Provident-Electron/Astrographer is recorded as a proposal/decision + handoff, never patched here.
- Companion reports: `01-pbt-design-workflow`, `02-live-browser-exploration`, `03-web-pbt-tool-landscape` (this report's tool-fit baseline).
- Relevant specs: `docs/specs/astrographer.md`, `docs/specs/astral.md`, `docs/specs/emerald.md`.

## Open items / gaps

- **Bombadil license ambiguity** (earlier write-ups said AGPL, current metadata MIT) — pin in `docs/decisions.md` (flagged in report `03`).
- **Main-process extractor is bespoke:** no off-the-shelf Bombadil main-process bridge — the suite would build the `mainProcess.evaluate` model extractor itself.
- **Deterministic main-process side effects** (native dialogs, os notifications) need shims/mocks; Electron's `Notification`/`dialog` APIs are the two main non-deterministic surfaces.
- **D4 parity harness cost** is real (two drivers per action) — park a "parity subset" budget so it stays cheap (parity-check the high-value interop actions, not every click).
- **Always-on Electron instrumentation is a security risk** (exposed V8 inspector) — instrument only in test builds (park decision).

---

## Sources

- [Electron | Playwright](https://playwright.dev/docs/api/class-electron) · [ElectronApplication | Playwright](https://playwright.dev/docs/api/class-electronapplication)
- Playwright Electron driver source: [packages/playwright-core/src/server/electron/electron.ts](https://github.com/microsoft/playwright/blob/main/packages/playwright-core/src/server/electron/electron.ts), [src/client/electron.ts](https://github.com/microsoft/playwright/blob/c0cc9802/packages/playwright-core/src/client/electron.ts)
- [currents-dev/playwright-best-practices-skill: testing-patterns/electron.md](https://github.com/currents-dev/playwright-best-practices-skill/blob/HEAD/testing-patterns/electron.md)
- [runebook — Mastering Electron E2E with Playwright: electron.launch](https://runebook.dev/en/docs/playwright/api/class-electron/electron-launch)
- [Spectron: Deprecation Announcement (issue #1045)](https://github.com/electron-userland/spectron/issues/1045) · [Spectron GitHub](https://github.com/electron-userland/spectron/) · [Looking for Maintainers (issue #896)](https://github.com/electron-userland/spectron/issues/896)
- [Electron docs: tutorial/automated-testing.md](https://github.com/electron/electron/blob/main/docs/tutorial/automated-testing.md), [tutorial/ipc.md](https://github.com/electron/electron/blob/main/docs/tutorial/ipc.md), [api/ipc-renderer.md](https://github.com/electron/electron/blob/master/docs/api/ipc-renderer.md), [api/notification.md](https://github.com/electron/electron/blob/main/docs/api/notification.md)
- [electron PR #36088 — pinning timeout-never notifications](https://github.com/electron/electron/pull/36088)
- [@wdio/electron-service (npm)](https://www.npmjs.com/package/@wdio/electron-service) · [wdio-electron-service README](https://github.com/webdriverio-community/wdio-electron-service/blob/main/README.md) · [docs/electron-apis/accessing-apis.md](https://github.com/webdriverio-community/wdio-electron-service/blob/main/docs/electron-apis/accessing-apis.md) · [docs/electron-apis/mocking-apis.md](https://github.com/webdriverio-community/wdio-electron-service/blob/main/docs/electron-apis/mocking-apis.md) · [docs/configuration/service-configuration.md](https://github.com/webdriverio-community/wdio-electron-service/blob/main/docs/configuration/service-configuration.md)
- [webdriverio/desktop-mobile: electron-service docs (browser-mode.md)](https://github.com/webdriverio/desktop-mobile/blob/main/packages/electron-service/docs/browser-mode.md)
- [agents-inc/skills: desktop-testing-electron SKILL.md + mocking example](https://github.com/agents-inc/skills/blob/main/dist/plugins/desktop-testing-electron/skills/desktop-testing-electron/SKILL.md)
- [fast-check](https://fast-check.dev/) · [fast-check model-based-testing docs](https://fast-check.dev/advanced/model-based-testing.md) · [fast-check-frontend example](https://github.com/mdubourg001/fast-check-frontend) · [fast-check npm](https://www.npmjs.com/package/fast-check)
- Electron process/unit-test guidance: [renderer-process-unit-tests.md](https://github.com/trae-op/electron-modular-boilerplate/blob/v0.1.6/docs/renderer-process-unit-tests.md), [main-process-modular-unit-tests.md](https://github.com/trae-op/electron-modular-boilerplate/blob/ac7db2b23134f6f5611e973752cc4e3bdfc1b924/docs/main-process-modular-unit-tests.md), [Emad Ibrahim — Testing Electron Apps](https://emadibrahim.com/electron-guide/testing)
- [electron-mock-ipc](https://github.com/h3poteto/electron-mock-ipc)
- Electron MCP-server references (D4 parity side): [kanishka-namdeo/electron-mcp](https://github.com/kanishka-namdeo/electron-mcp), [iamvinitk/electron-mcp](https://github.com/iamvinitk/electron-mcp), [laststance/electron-mcp-server](https://github.com/laststance/electron-mcp-server), [TheRealSeanDonahoe/electromcp](https://github.com/TheRealSeanDonahoe/electromcp)
- Electron fuzzing research: [Buzz to Boom — arXiv 2607.20698](https://arxiv.org/html/2607.20698) ([pubdb.com listing](https://pubdb.com/paper/2607.20698)), [replicafuzz](https://github.com/Atomics-hub/replicafuzz) ([architecture.md](https://github.com/Atomics-hub/replicafuzz/blob/main/docs/architecture.md)), [0day.gg — Looting Electron Apps Via The V8 Inspector](https://0day.gg/blog/looting-electron-apps/)
- Bombadil Manual: [browser/1.2-how-it-works.html](https://antithesishq.github.io/bombadil/browser/1.2-how-it-works.html), [browser/3.3-default-properties-and-action-generators.html](https://antithesishq.github.io/bombadil/browser/3.3-default-properties-and-action-generators.html), [browser/3.4.4-action-generators.html](https://antithesishq.github.io/bombadil/browser/3.4.4-action-generators.html)
- [fast-check — Parallel async properties discussion (temporal/asynchronous PBT)](https://github.com/dubzzz/fast-check/issues/190) · [fast-check — delay after last command while shrinking](https://github.com/dubzzz/fast-check/issues/462)
- Playwright window-handling issue (relevant to multi-window PBT): [microsoft/playwright #11095](https://github.com/microsoft/playwright/issues/11095)
