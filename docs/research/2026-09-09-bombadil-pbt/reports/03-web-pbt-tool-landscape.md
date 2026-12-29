# Property-Based / Fuzz / Model-Based Web Testing — Tool Landscape

**Report ID:** `03-web-pbt-tool-landscape`
**Research thread:** `2026-09-09-bombadil-pbt`
**Date:** 2026-09-09
**Focus (F3):** Survey of the current tools for **property-based, fuzz, and model-based testing of web applications**, evaluating each for capability (which property classes it can check — invariants / temporal / state-machine), whether it **drives a live browser**, **license** (AGPL-compatible, per constraint D1), **local-first usability** (D2), maturity, and gaps — and its **fit vs Bombadil**. Note which are **JS/TS-native** (most relevant to a JS foundation suite like Provident-Electron Layer 1).
**Grounded against:** live web sources as of 2026-09-09 (fast-check model-based testing + state-machine docs, jsverify, Hypothesis + stateful testing, GraphWalker, ModelJUnit, gremlins.js, Playwright accessibility / axe-core, Bombadil Manual browser pages + npm/repo metadata, Quickstrom, xstate-marionettist).
**Suite context:** Auspicion Suite top-level architecture repo (planning-only — no tool source here; tool-change leads map to `docs/defects.md` + `docs/HANDOFF.md`). Constraints D1–D4 apply, notably D1 (open-source/AGPL) and D2 (local-first).

---

## Summary

The web-app PBT landscape is a **layered market with one clear convergence point.** Every approach under examination drives (or pairs with) a **real browser** rather than mocking the DOM, and the dominant composition — endorsed by the ecosystem itself — is **fast-check's model-based/state-machine mode driving Playwright.** That combination gives you the three Bombadil property classes (invariants, temporal/guarantees, state-machine legality) *plus* the one feature Bombadil still lacks (shrinking), from a mature, actively-maintained, permissively-licensed JS/TS library — and it runs fully self-hosted. Bombadil itself is the reference embodiment of the exact same loop (extractor → action generator → property → default actions → error channels), but it remains in beta: no auth/setup hooks, shrinking/fuzzing/determinism on the roadmap. So the practical recommendation mirrors report `02`'s: **build the baseline on Playwright + fast-check model-based now, keep Bombadil as a WATCH item, and treat the accessibility layer (axe-core) and the chaos layer (gremlins.js) as cheap add-on invariant/unknown-unknown channels.**

For a **JS/TS-native** foundation suite (Provident-Electron + Astrographer/Emerald/Astral), **fast-check is the clear anchor**, flanked by **Playwright (browser driving)**, **axe-core** (a11y invariants), and **gremlins.js** (monkey/chaos smoke). Hypothesis, GraphWalker, and ModelJUnit are all solid but **non-JS** (Python/Java) and therefore a weaker fit for a pure-JS Layer-1 stack — they make sense only where the suite already has a Python/Java component.

---

## The three property classes, restated as the scoring rubric

To compare tools fairly against Bombadil, each is scored on which of these it can check:

- **Invariants** — assertions that are "always true" after every action ("subtotal never negative," "modal never open and closed," "error count never exceeds a bound"). Bombadil expresses these with the `always` operator.
- **Temporal / guarantee properties** — assertions about behavior *over time* ("a notification appears and then disappears within 5 seconds," "after a push, the page settles into state S"). Bombadil: sliding-window, guarantee, contextful-guarantee, resource-leak detectors, and its state-machine example.
- **State-machine / model-based legality** — "from state A, only transitions X/Y are legal, and every reachable state satisfies P." Bombadil: the state-machine property example.
- **Live-browser driving** — the property runner actually clicks/scrolls/navigates a real page (D4 parity surface), as opposed to testing units in isolation.
- **Shrinking** — reducing a failing action sequence to a minimal counterexample.

Plus cross-cutting fit: **JS/TS-native**, **license/D1**, **local-first/D2**, **maturity**, **gaps**.

---

## Tool-by-tool survey

### 1. fast-check — the anchor JS/TS PBT library

- **What it does:** The standard property-based testing framework for JavaScript/TypeScript (v4.x, [npm](https://www.npmjs.com/package/fast-check)). Generates random values from **arbitraries**, runs a predicate many times, and — crucially — **shrinks** failing inputs to a minimal counterexample. The modern surface is a first-class **model-based / state-machine mode** ([fast-check model-based testing](https://fast-check.dev/advanced/model-based-testing.md)) where the author defines a `model` (abstract state), a set of **commands** (each with its own arbitrary + `run`/`check`), and a `real` system under test; the runner executes a random command sequence and re-checks invariants on both model and real state after every step, shrinking the whole failing sequence.
- **Properties it can check:** **Invariants** (yes — the core), **state-machine/model-based legality** (yes — first-class command/model/real mode), **temporal/guarantees** (indirectly — predicates are arbitrary `async` functions, so you can await a "disappears within 5s" wait inside a predicate, but there is **no first-class temporal operator**; Bombadil's sliding-window/guarantee sugar is not built in).
- **Drives a live browser?** **No, not by itself** — but the ecosystem's dominant pattern pairs fast-check model-based commands with **Playwright** so each command performs a real browser action and reads real page state into the `real` model. Public examples ([fast-check-frontend](https://github.com/mdubourg001/fast-check-frontend), [model_based_testing_with_playwright](https://github.com/nora-weisser/model_based_testing_with_playwright)) demonstrate exactly the Bombadil extractor→act→assert loop.
- **License / D1:** **MIT** — fully AGPL-compatible, even for closed/serviced products.
- **Maturity:** **High / actively maintained** (frequent releases to v4.9.0). Widely adopted, well documented.
- **Local-first / D2:** **Excellent** — pure npm library, zero cloud, runs locally.
- **JS/TS-native:** **Yes.**
- **Fit vs Bombadil:** The closest "now-mature" complement. Gives Bombadil's invariant + state-machine coverage **plus shrinking today**; the main gap vs Bombadil is no built-in **default action set** (forward/back/scroll/click-on-clickables) and no temporal operator — you author commands and temporal waits yourself.

### 2. Bombadil — the reference pattern

- **What it does:** The tool from the source notes ([GitHub](https://github.com/antithesishq/bombadil/), [npm `@antithesishq/bombadil`](https://registry.npmjs.org/@antithesishq/bombadil)) — a JS/TS authoring surface over a native (Rust) execution core. **Extractor** lifts structured page state; **action generators** return a weighted tree of possible next actions plus **default actions** (forward, back, scroll, click-on-clickables); **properties** (invariants via `always`, sliding-window, guarantee, contextful-guarantee, state-machine), **error channels** (uncaught exceptions, console warn/error), **resource-leak detection** ([Manual — Properties](https://antithesishq.github.io/bombadil/browser/3.4.1-properties.html)).
- **Properties it can check:** **Invariants** (yes — `always`), **temporal/guarantees** (yes — `always`/sliding-window/guarantee operators are first-class), **state-machine** (yes — documented counter example).
- **Drives a live browser?** **Yes** — that is its core premise (real browser via CDP/Playwright).
- **License / D1:** **MIT** (per the [GitHub repo license metadata](https://github.com/antithesishq/bombadil) and the npm `license` field) — strongly AGPL-compatible. (Earlier public descriptions referenced AGPL; current published metadata is MIT.)
- **Maturity:** **Low / beta** (v0.7.3). Per the source notes and manual: no login forms, no setup/cleanup forms; **shrinking**, improved fuzzing, custom actions, deterministic system testing are **upcoming**.
- **Local-first / D2:** **Excellent** — self-hosted local binary + npm libs, runs on Mac/Linux.
- **JS/TS-native:** Yes for the authoring surface (the execution core is Rust, which is fine — the *interface* is JS/TS).
- **Fit vs Bombadil:** Baseline comparison object. Gap today: shrinking, auth/setup hooks, fuzzing maturity, determinism. When those land it is the most complete single-package embodiment of the pattern.

### 3. jsverify — legacy JS PBT

- **What it does:** Property-based testing for JavaScript "like QuickCheck" ([site](https://jsverify.github.io/), [npm](https://www.npmjs.com/package/jsverify)), with arbitraries, generators, and shrink. A direct forerunner of fast-check.
- **Properties:** **Invariants** (yes), **state-machine/temporal** (no — no model-based or temporal machinery), **live browser** (no — it is a pure value-level PBT lib; you'd build the browser loop yourself).
- **License / D1:** **MIT** — AGPL-compatible.
- **Maturity:** **Dormant / maintenance-light** — last push `2021-04-05`; superseded by fast-check.
- **Local-first / D2:** Excellent.
- **JS/TS-native:** Yes.
- **Fit vs Bombadil:** Only a value-level invariant check; no browser, no state model. **Not recommended** except as historical precedent — fast-check subsumes it.

### 4. Hypothesis (+ Hypothesis-jsdom / Playwright/Selenium for Python web)

- **What it does:** The de-facto property/state PBT library for **Python** ([site](https://hypothesis.readthedocs.io/en/latest/)). Strategies, **stateful testing** (`RuleBasedStateMachine`, `self`) — commands + model state + a real system, re-checked after each step, comparable to fast-check's model-based mode. For web, it drives browsers via Selenium or Playwright from Python strategy callbacks, and Hypothesis-jsdom targets the jsdom fake-DOM (separate project, less active).
- **Properties:** **Invariants** (yes), **state-machine/stateful** (yes — stateful testing), **temporal** (indirectly — wait/event-loop assertions inside rule callbacks, no temporal operator), **live browser** (yes, when paired with Selenium/Playwright; not first-class in Hypothesis itself).
- **License / D1:** **MPL-2.0** (the `hypothesis-python` package; e.g. [license](https://github.com/HypothesisWorks/hypothesis/blob/master/hypothesis-python/LICENSE.txt), noted as MPL). MPL is permissive/copy-left-lite and — as a test-only dev dependency — is AGPL-compatible in practice for the suite's own source.
- **Maturity:** **High / very actively maintained** (v6.167.x).
- **Local-first / D2:** Excellent.
- **JS/TS-native:** **No** (Python). The closest analog to fast-check's model mode is its stateful-testing API, not the web-facing JS surface.
- **Fit vs Bombadil:** Capability-parity conceptually, but **Python-native** — fits only if the suite has a Python component (e.g. a backend service in Zodiac/Firmament). For the JS Layer-1 foundation, fast-check is the better fit.

### 5. ModelJUnit — Java model-based generator

- **What it does:** The classic Java library for **model-based / state-machine test generation** ([SourceForge](https://sourceforge.net/projects/modeljunit/)): model the system as an FSM, and ModelJUnit walks it with coverage strategies to generate action sequences. Web usage pairs it with Selenium/Appium so each FSM transition performs a browser action.
- **Properties:** **State-machine** (yes — its entire purpose is graph/FSM generation), **invariants** (yes — per-state `@Action` preconditions + invariants), **temporal** (partial — FSM temporal reasoning), **live browser** (only via external Selenium integration).
- **License / D1:** Open source (hosted on SourceForge); verify exact SPDX before commercial embedding, but the project is permissive/BSD-MIT-class.
- **Maturity:** **Mature but Java-era / low active development.** 
- **Local-first / D2:** Good.
- **JS/TS-native:** **No** (Java).
- **Fit vs Bombadil:** The academic ancestor of graph-based generation (Bombadil's weighted action tree is a more flexible cousin). For a JS suite it is a weak direct fit; GraphWalker does the same graph-walk job with better tooling.

### 6. GraphWalker — graph/model-based test generator

- **What it does:** Generates tests by **walking a state graph** (states/edges) with explicit **coverage criteria** (all-edges, all-vertices, stop conditions) ([site](https://graphwalker.github.io/), [repo](https://github.com/GraphWalker/graphwalker-project)). Web examples drive Selenium/Appium from generated sequences.
- **Properties:** **State-machine/coverage** (yes — its whole purpose), **invariants** (yes — per-node assertions), **temporal** (no first-class temporal operator — coverage over the graph encodes order), **live browser** (via Selenium/Appium integration, e.g. [graphwalker-selenium](https://github.com/sajtizsolt/graphwalker-selenium)).
- **License / D1:** **MIT** ([LICENSE](https://github.com/GraphWalker/graphwalker-project/blob/master/LICENSE)).
- **Maturity:** **Mature** (widely documented), Java-centric tooling.
- **Local-first / D2:** Good.
- **JS/TS-native:** **No** (Java CLI / model files).
- **Fit vs Bombadil:** A stricter, coverage-driven cousin of Bombadil's action generators. Choose it only when you want **explicit graph coverage guarantees** over weighted exploration; heavier than the fast-check model mode for a JS suite.

### 7. gremlins.js — monkey / chaos testing

- **What it does:** Injects **"gremlins"** — a clicker, form-filler, typer, scroller, toucher, etc. — into a real page and lets them act under a strategy (random, aggression) to find crashes ([GitHub](https://github.com/marmelab/gremlins.js/)). It is a **pure browser** library, so it can be dropped into a page or scripted via Playwright/Puppeteer.
- **Properties:** **None first-class** — it generates *input chaos*, not written invariants; it surfaces **uncaught exceptions / console errors** as the failure channel (close to Bombadil's error-channel idea but without an extractor/property language). No invariants, no temporal, no shrinking, no state model.
- **Drives a live browser?** **Yes** — directly in the page / via Playwright.
- **License / D1:** **MIT** ([LICENSE](https://github.com/marmelab/gremlins.js/blob/master/LICENSE)).
- **Maturity:** **Stable-ish**; v2 is a public **beta** line; widely used for smoke/chaos.
- **Local-first / D2:** Excellent (injectable local lib).
- **JS/TS-native:** **Yes** (browser-downloadable / npm).
- **Fit vs Bombadil:** The "unknown-unknowns / default-actions" complement — Bombadil's default actions (forward/back/scroll/click) are a restrained, property-driven form of monkeying; gremlins is the *unrestrained* chaos layer. Best used as a coarse crash-net before/alongside property checks.

### 8. axe-core / Playwright accessibility-invariant checks

- **What it does:** **axe-core** is the canonical automated accessibility engine ([Deque](https://www.deque.com/axe/axe-core/)). It is a JS runtime you inject into a page and run a rule set against; **Playwright** now ships built-in accessibility snapshot support that wraps axe-core ([Playwright accessibility testing](https://playwright.dev/docs/next/accessibility-testing)). 
- **Properties:** **Invariants for accessibility** — each axe rule is effectively an "always true over the DOM" check (contrast, headings, ARIA, labels), so running axe after every action in a PBT loop doubles as a **declarative invariant engine** for a whole class of "unknown-knowns" that hand-written invariants rarely cover. No temporal, no state-model.
- **Drives a live browser?** No (it is a checker injected into the page; the browser is driven by the runner).
- **License / D1:** **MPL-2.0-no-copyleft-exception** (`axe-core` — an [open SPDX issue](https://github.com/dequelabs/axe-core/issues/4695) tracks the exact SPDX code). MPL is fine as a dev/test dependency and AGPL-compatible for the suite's own sources.
- **Maturity:** **High** (industry-standard, maintained by Deque).
- **Local-first / D2:** Excellent.
- **JS/TS-native:** **Yes.**
- **Fit vs Bombadil:** A dedicated **invariant source** the pattern has no native equivalent for — Bombadil's invariants are app-specific, not a11y-rule catalogs. Plugging axe into a fast-check/Playwright or Bombadil loop yields "always-accessible" as a universal invariant.

### 9. Quickstrom (context — temporal, browser-native PBT)

- **What it does:** A browser-native acceptance-testing tool that checks **LTL temporal-logic properties** ("this is the case now, and eventually that happens") against a running web app ([Quickstrom](https://quickstrom.io/), [docs](https://docs.quickstrom.io/en/latest/)). It is a direct temporal-property complement to Bombadil's invariant focus.
- **Properties:** **Temporal** (yes — LTL is its first-class model), **invariants** (yes), **live browser** (yes).
- **License / D1 / native:** Referenced in report `02`; historically AGPL-3.0 / closed-adjacent; verify current. Haskell-based tooling → not JS/TS-native.
- **Fit vs Bombadil:** The temporal-property benchmark; if the suite needs strong "eventually" semantics and can accept a non-JS engine, it is the reference for what a first-class temporal operator should look like.

### 10. xstate-marionettist (adjacent — XState + Playwright state-machine testing)

- **What it does:** Drives **state machines authored in XState** through a real browser with Playwright, asserting legal transitions ([repo](https://github.com/rjdestigter/xstate-marionettist)). If the suite models UI flows as state machines (a natural fit for Astrographer's graph editor or Emerald's wizards), this gives model-based browser testing directly from the app's own state-chart, rather than a hand-written test model.
- **Properties:** **State-machine** (yes — driven by the app's own machines), **live browser** (yes via Playwright).
- **License / D1 / native:** Open-source; verify SPDX before embedding. JS/TS-native.
- **Fit vs Bombadil:** Complements the model-based story when the *application already has* explicit state machines — reuse them as the test oracle instead of duplicating a model. Note Bombadil itself exposes a state-machine property.

---

## JS/TS-native ranking (the relevant set for a JS Foundation Layer 1)

| # | Tool | JS/TS | State-model | Temporal | Browser | Shrink | License | Maturity |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | **fast-check** | ✅ | ✅ first-class | ◐ manual | via Playwright | ✅ | MIT | High |
| 2 | **Bombadil** | ✅ (surface) | ✅ | ✅ first-class | ✅ owns it | ❌ roadmap | MIT | Beta |
| 3 | **gremlins.js** | ✅ | ❌ | ❌ | ✅ | ❌ | MIT | Beta-stable |
| 4 | **axe-core / Playwright a11y** | ✅ | ❌ (invariant cat.) | ❌ | (injected) | ❌ | MPL-2.0‑no‑copyleft‑exception | High |
| 5 | **xstate-marionettist** | ✅ | ✅ (reuses app machines) | ◐ | ✅ | ❌ | open‑src | Young |
| 6 | jsverify | ✅ | ❌ | ❌ | ❌ | ✅ | MIT | Dormant |
| − | Hypothesis, GraphWalker, ModelJUnit, Quickstrom | ❌ | varies | varies | varies | varies | var. | High (non‑JS) |

Legend: ✅ first-class · ◐ via authoring/waits · ❌ absent.

**The pragmatic stack for the suite:** **fast-check model-based + Playwright** (invariants + state-machine + shrinking + browser), **axe-core** (universal a11y invariants), **gremlins.js** (chaos / unknown-unknowns crash-net), keeping **Bombadil** as the maturation WATCH (it would subsume most of this once it exits beta and lands shrinking + auth/setup hooks). This is 100% JS/TS, MIT/MPL, and self-hosted.

## Recommended adoption path (mapped to the suite's surfaces)

1. **Baseline now:** fast-check model-based commands over Playwright for Astrographer (graph editor state machine), Emerald (authoring/wizard flows), Astral (page push/receive legality). Covers invariants + state-machine + shrinking, self-hosted, MIT.
2. **Universal invariant:** inject axe-core after each generated action to enforce "always-accessible."
3. **Unknown-unknowns net:** gremlins.js chaos pass for uncaught-exception/console-error crash smoke, mirroring Bombadil's error-channel philosophy.
4. **Temporal semantics when needed:** adopt Bombadil's guarantee/sliding-window vocabulary (or Quickstrom's LTL) as the *specification pattern*; implement the waits in fast-check predicates today.
5. **Park Bombadil:** keep as WATCH until it adds auth/setup hooks and shrinking; it remains the reference embodiment of the whole loop and would unify 1–3.
6. **D4 MCP-GUI parity harness** (directly reusable): model/extract a reference state once, generate actions against both the live GUI and the live MCP endpoint, assert agreement with no uncaught errors — the model-based "reference-vs-implementation" idea applied to UI **and** API surface, exactly as report `02` proposed.

## Gaps & open items for the suite

- **No JS-native first-class temporal operator** is production-mature today outside of Quickstrom/Bombadil (both non-ideal / beta). The suite should define the temporal **vocabulary** in its spec language now and expect to implement the operator in whatever runner it adopts.
- **ModelJUnit/GraphWalker** are Java; **Hypothesis** is Python. Adopt them only where the suite already has a Python/Java component (backend services), not for the JS Layer-1.
- **Licenses are all safe for D1 as dev dependencies** (MIT/MPL class); only Quickstrom and xstate-marionettist need SPDX verification before embedding, and none is copyleft on the suite's own sources.
- **Bombadil license discrepancy** (earlier public write-ups referenced AGPL; current GitHub/npm metadata is MIT) should be pinned in `docs/decisions.md` if Bombadil is adopted.

## Sources consulted

- fast-check — [home](https://fast-check.dev/), [npm](https://www.npmjs.com/package/fast-check), [model-based testing](https://fast-check.dev/advanced/model-based-testing.md), [fast-check-frontend](https://github.com/mdubourg001/fast-check-frontend), [model_based_testing_with_playwright](https://github.com/nora-weisser/model_based_testing_with_playwright)
- Bombadil — [GitHub](https://github.com/antithesishq/bombadil/), [npm `@antithesishq/bombadil`](https://registry.npmjs.org/@antithesishq/bombadil), [Manual — Properties](https://antithesishq.github.io/bombadil/browser/3.4.1-properties.html), [Manual — Introduction](https://antithesishq.github.io/bombadil/browser/1-introduction.html)
- jsverify — [site](https://jsverify.github.io/), [npm](https://www.npmjs.com/package/jsverify), [repo](https://github.com/jsverify/jsverify/)
- Hypothesis — [site](https://hypothesis.readthedocs.io/en/latest/), [license](https://github.com/HypothesisWorks/hypothesis/blob/master/hypothesis-python/LICENSE.txt), [PyPI](https://pypi.org/project/hypothesis/)
- ModelJUnit — [SourceForge](https://sourceforge.net/projects/modeljunit/), [code tree](https://sourceforge.net/p/modeljunit/code/HEAD/tree/trunk/modeljunit/)
- GraphWalker — [site](https://graphwalker.github.io/), [project](https://github.com/GraphWalker/graphwalker-project), [LICENSE](https://github.com/GraphWalker/graphwalker-project/blob/master/LICENSE), [graphwalker-selenium](https://github.com/sajtizsolt/graphwalker-selenium)
- gremlins.js — [GitHub](https://github.com/marmelab/gremlins.js/), [LICENSE](https://github.com/marmelab/gremlins.js/blob/master/LICENSE), [v2 blog](https://marmelab.com/blog/2020/06/02/gremlins-2.html)
- axe-core — [Deque](https://www.deque.com/axe/axe-core/), [LICENSE](https://github.com/dequelabs/axe-core/blob/HEAD/LICENSE), [SPDX issue](https://github.com/dequelabs/axe-core/issues/4695), [Playwright accessibility testing](https://playwright.dev/docs/next/accessibility-testing)
- Quickstrom — [site](https://quickstrom.io/), [docs](https://docs.quickstrom.io/en/latest/faq.html)
- xstate-marionettist — [GitHub](https://github.com/rjdestigter/xstate-marionettist), [XState testing](https://stately.ai/docs/xstate-test)
