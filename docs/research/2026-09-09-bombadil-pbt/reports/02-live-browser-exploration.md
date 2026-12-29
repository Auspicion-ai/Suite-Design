# Live-Browser Action-Exploration: The Bombadil Pattern and Its Literature/Tool Home

**Report ID:** `02-live-browser-exploration`
**Research thread:** `2026-09-09-bombadil-pbt`
**Date:** 2026-09-09
**Focus (F2):** The pattern Bombadil embodies — driving a **real browser** to explore a state space while checking that **always-true properties** hold. Each mechanism (extractor, action generators, error channels, shrinking, in-browser fuzzing, deterministic system testing) explained and mapped to its literature/tool home (model-based testing, GraphWalker, state-machine testing, Monkey testing, end-to-end property tests, Chrome DevTools Protocol / Playwright-driven exploration).
**Grounded against:** live web sources as of 2026-09-09 (Bombadil Manual browser pages, Quickstrom, Antithesis deterministic-simulation testing, GraphWalker, Android Monkey + random-testing studies, fast-check model-based testing, Chrome DevTools Protocol / Playwright, TU Delft invariant-based UI testing, fuzzing literature).
**Suite context:** Auspicion Suite top-level architecture repo (planning-only — no tool source here; tool-change leads map to `docs/defects.md` + `docs/HANDOFF.md`). Constraints D1–D4 apply, notably D2 (local-first) and D4 (MCP-GUI feature parity).

---

## Summary

Bombadil is the reference implementation of a single, coherent idea: **stop mocking the DOM and instead drive a real browser through generated action sequences, asserting invariants after every step.** The loop is *extract → act → assert → shrink*. An **extractor** lifts structured state out of the live page (text, DOM values, console logs); **action generators** produce a *weighted tree* of candidate actions biased toward the regions of the app you care about, plus safe default actions (forward, back, scroll, click-on-clickables); **error channels** (uncaught exceptions, console warn/error) act as universal "something is wrong" signals; **shrinking** reduces a failing action sequence to its minimal core; and **deterministic system testing** re-runs exploration with randomness and network removed so the journey is reproducible.

This is not a new discipline — Bombadil composes well-established threads: state-machine / model-based testing (GraphWalker, fast-check's model-based mode), invariant-based UI testing (TU Delft's Ajax/web work), random exploratory testing (Android Monkey), end-to-end property tests (Quickstrom's LTL-spec acceptance testing), and the control layer shared by all of them (Chrome DevTools Protocol via Playwright/Puppeteer). Bombadil's contribution is the *packaging*: a JS/TS authoring surface over a Rust execution core that treats a real, self-hostable browser as the unit under test.

**Feasibility for a small self-hostable team:** high *conceptually*, medium *operationally*. Every tool in the stack is open-source and runs locally (D1/D2 fit); the real cost is authoring the extractor + action-generator + property layer and — today — Bombadil's beta immaturity (no login/setup hooks). The single highest-value, suite-specific application is **D4 MCP-GUI parity**: model the app once, generate action sequences, and assert the live GUI and the live MCP endpoint agree — the model-based "reference vs. implementation" idea extended from a code object to a UI *and* an API surface.

---

## F2(a) — The extractor: pulling structured state out of a live page

**The mechanism.** A property check needs a *readable abstraction* of the page at every step — not pixels. Bombadil's **extractor** is that view: it reads the live page and returns structured state (e.g. a cart `subtotal`, a count of `errors`, a set of visible buttons, a current route) that the property layer can assert against. It is the boundary between "what the app is rendering" (DOM, text, computed values, console) and "what the test can reason about" (typed values in a state object).

- [Bombadil Manual — Extractors](https://antithesishq.github.io/bombadil/browser/3.4.2-extractors.html) — the canonical description: an extractor produces the current *page state* (text, values, errors) that properties are written against.
- [Bombadil Manual — Properties](https://antithesishq.github.io/bombadil/browser/3.4.1-properties.html) — how the extracted state feeds assertions: an invariant reads the extractor output and checks "this is always true."
- [`@antithesishq/bombadil/browser`](https://antithesishq.github.io/bombadil/browser/4.2.3-antithesishqbombadilbrowser.html) — the browser API surface through which extraction actually happens.
- [Bombadil — GitHub](https://github.com/antithesishq/bombadil/) and [DEV.co overview](https://dev.co/testing/open-source/bombadil) — corroborate the extractor's role in the overall architecture.

**Literature/tool home.** Extraction is the "oracle interface" of model-based and invariant-based GUI testing — the code that maps a concrete screen to the abstract state that a model or invariant references:

- **Invariant-based automatic testing of Ajax UIs** (TU Delft): the invariant checker reads an abstract state extracted from the DOM after every action — the direct academic ancestor of the extractor. See [Invariant-Based Automatic Testing of Ajax User Interfaces](https://repository.tudelft.nl/file/File_1db0abd8-4c98-4ee1-adae-434ce53dc95b) and [Invariant-Based Automatic Testing of Modern Web Applications](https://repository.tudelft.nl/file/File_8802233e-439d-4371-b50c-ffb8e943a16a?preview=1), plus [Automatic invariant detection in dynamic web applications](http://resolver.tudelft.nl/uuid:df700052-3b1b-4e5c-98f1-5538138e44af) (the companion on *finding* the invariants to then extract against).
- **Quickstrom** extracts a parseable page-state (its view model) and checks LTL temporal-logic properties against it: [How Quickstrom works](https://docs.quickstrom.io/en/latest/topics/how-it-works.html) and [Quickstrom's specification language](https://docs.quickstrom.io/en/latest/topics/specification-language.html).
- **fast-check model-based testing** makes extraction the "model state vs. real state" comparison point: [fast-check Model-Based Testing](https://fast-check.dev/advanced/model-based-testing.md).

**Feasibility/notes.** Extraction is pure, self-hostable frontend code over standard DOM APIs (D2/D1 fine). The design subtlety is *what to extract*: too little and invariants can't see enough; extracting the raw DOM defeats the abstraction. The right granularity is the *business-relevant* value ("subtotal," "error list," modal-open/closed), which is exactly what Bombadil's examples target.

---

## F2(b) — Action generators: a weighted tree of possible actions

**The mechanism.** Given the current extracted state, an **action generator** returns a *tree of possible next actions* for that state, and Bombadil samples from it. Crucially the sampling is **weighted** so the exploration spends more effort in the regions of the application you are interested in (e.g. the checkout flow rather than the footer). On top of user-authored generators there are **default actions** (forward, back, scroll, click-on-clickables) so that even a generator-free spec still explores the app structurally.

- [Bombadil Manual — Action generators](https://antithesishq.github.io/bombadil/browser/3.4.4-action-generators.html) — the canonical reference: "functions that return a tree of possible actions on the current state," with weighting to favor regions of interest.
- [`@antithesishq/bombadil/actions`](https://antithesishq.github.io/bombadil/browser/4.2.2-antithesishqbombadilactions.html) and [bombadil-action](https://github.com/antithesishq/bombadil-action) — the built-in/default action set (forward, back, scroll, click) exposed as a package.
- [Bombadil Manual — Reproducing violations](https://antithesishq.github.io/bombadil/browser/2.4-reproducing-violations.html) — the loop that the generator feeds into (act → assert → on violation, reproduce).

**Literature/tool home.** Action generation is where the state-space-exploration family differs from example-based scripts. The "tree of actions sampled with bias" idea has two clear homes:

- **GraphWalker — graph/model-based test generation.** A graph of states and edges is *walked* to generate action sequences that cover the model; actions are the transitions labeled on edges. See [GraphWalker](https://graphwalker.github.io/), [graphwalker-project](https://github.com/GraphWalker/graphwalker-project), [GraphWalker-Examples](https://github.com/jasalguero/GraphWalker-Examples), and the web/UI examples e.g. [graphwalker-selenium](https://github.com/sajtizsolt/graphwalker-selenium) and the [java-appium example](https://github.com/GraphWalker/graphwalker-example/blob/master/java-appium/README.md). Here the "weighting toward interest" is replaced with explicit coverage criteria (all-edges, all-vertices, stop-conditions) — a more rigid cousin of Bombadil's weighted sampling.
- **Model-based testing generally.** The generator draws next actions according to the model's next-transition set. Canonical surveys: [A survey on model-based testing approaches (Utting/Pretschner/Legeard)](https://doi.org/10.1145/1353673.1353681), [State-based models in model-based testing: a systematic review](https://doi.org/10.1109/kbei.2017.8324934), and [A systematic review of state-based test tools (STTT)](https://dl.acm.org/doi/10.1007/s10009-013-0291-0).
- **Reinforcement-learning / curiosity-driven exploration** is the next-gen form of "bias discovery": rather than hand-weighting, the agent learns which regions to explore (and how to verify a mutated page). See [Automatic Web Testing Using Curiosity-Driven Reinforcement Learning](https://arxiv.org/pdf/2103.06018) and [Using Webpage Comparison Method for Automated Web Application Testing with Reinforcement Learning](https://doi.org/10.46604/ijeti.2024.14104). Bombadil's *hand-weighting* is the pragmatic middle ground: cheaper than RL, but it requires the author to know ahead of time which regions matter.

**Feasibility/notes.** Writing action generators is the main authoring cost. It is open-source, self-hostable code (D1/D2 fine). The "tree + weights" model is more expressive than GraphWalker's flat graph (it can express context-dependent branches) but requires more authoring thought; Bombadil's default actions lower the barrier because exploration still happens without a custom generator.

---

## F2(c) — Error channels: uncaught exceptions and console warn/error as failure signals

**The mechanism.** Not every bad state is caught by an explicit invariant. Bombadil treats the browser's own error reporting as a *first-class failure signal*: **uncaught exceptions** and **logged console warnings/errors** are surfaced as violations even if no named property triggers. This is important because generated exploration produces states a human never designed a property for — the error channel is the safety net that catches "unknown-unknowns" without the author having predicted them (echoing the four-quadrant epistemology in the 00 distillation).

- Bombadil's default error channels are documented in the source distillation and the manual's error/properties pages ([Properties](https://antithesishq.github.io/bombadil/browser/3.4.1-properties.html), [Introduction](https://antithesishq.github.io/bombadil/browser/1-introduction.html)): uncaught exceptions and console warn/error are reported as violations.
- The **TU Delft invariant-based** line likewise re-checks for runtime errors/console after each action, not just at the end: [Invariant-Based Automatic Testing of Ajax User Interfaces](https://repository.tudelft.nl/file/File_1db0abd8-4c98-4ee1-adae-434ce53dc95b).

**Literature/tool home.** "Watch the console / catch uncaught errors" is a standard harness hook across browser testing:

- **Playwright** surfaces page errors and console messages as first-class events (`pageerror` / `console`), precisely so testers can assert no unexpected error/warning was emitted during an action: see [Playwright actionability / auto-waiting](https://playwright.dev/docs/actionability) and Playwright's page-event API (which Bombadil's Rust core, and any Chromium-level harness, builds on).
- **CDP** is the underlying channel: [Chrome DevTools Protocol](https://github.com/dreygur/cdp-protocol) exposes `Runtime.exceptionThrown`, `Runtime.consoleAPICalled`, and `Log.entryAdded` events that become the structured error stream. See also the [playwright_cdp Rust crate](https://docs.rs/playwright-cdp/latest/playwright_cdp/) and [CDP in Playwright architecture](https://www.skakarh.com/blog/playwright-architecture-cdp) for how the protocol carries errors to the harness.

**Feasibility/notes.** Nearly free — it is a thin listener over existing CDP/Playwright events, fully self-hostable (D1/D2 fine), and it converts "the browser saw something alarming" into an automatic invariant. It is also a strong candidate for the **D4 / MCP-GUI parity** harness: run the GUI exploration and simultaneously open the matching MCP endpoint; any exception or console error on *either* surface is a parity defect.

---

## F2(d) — Shrinking: find the minimal failing action sequence

**The mechanism.** When generated exploration finds a violation, the raw counter-example is often a *long* action sequence with much irrelevant noise. **Shrinking** reduces the failing sequence to the minimum needed to still reproduce the error — so the author gets a clean, shortest "how to reproduce," not a wall of steps. Bombadil's roadmap lists shrinking as an upcoming feature; the concept comes straight from property-based testing (QuickCheck).

- Bombadil roadmap/upcoming: **shrinking** (find the minimum number of actions required to find the error) and **improved fuzzing** are listed among upcoming features (per the 00 source distillation). The manual's [Reproducing violations](https://antithesishq.github.io/bombadil/browser/2.4-reproducing-violations.html) documents the current reproduction workflow; the "add test case reproduction" work is tracked in [PR #177](https://github.com/antithesishq/bombadil/pull/177).
- **QuickCheck (Haskell)** is the original home of shrinking: after a counter-example, it tries progressively simpler inputs until it finds one that still fails. See [Test.QuickCheck source](https://hackage-content.haskell.org/package/QuickCheck-2.18.0.0/docs/src/Test.QuickCheck.html) and the dedicated [Shrinking chapter](https://propertesting.com/book_shrinking.html) of the *Property-Based Testing* book.
- **fast-check** implements shrinking today (JS/TS), including model/state-machine sequences: [fast-check](https://github.com/dubzzz/fast-check/) and [Model-Based Testing](https://fast-check.dev/advanced/model-based-testing.md).

**Literature/tool home.** Shrinking is a core, well-understood PBT feature (QuickCheck-derived), and its *sequence-shrinking* variant (for model/state-machine runs) is exactly what Bombadil needs for action sequences. In the **GUB (GUI + model)** and **delta-debugging** literature, the same idea appears as *minimizing failing test cases* (minimal counterexample / delta debugging); Bombadil's "shrink the action list" is the browser-domain restatement.

**Feasibility/notes.** This is the one mechanism Bombadil does **not** ship yet — so today the practical path for the suite is to adopt a runner that shrinks *now* (fast-check model-based, QuickCheck-family) and to treat Bombadil's shrinking as a maturation signal rather than a present capability. Shrinking is cheap operationally and is a major usability win (short, minimal reproductions).

---

## F2(e) — Fuzzing / random action sequences inside a live browser

**The mechanism.** Beyond structured, weighted generators, Bombadil's roadmap lists **improved fuzzing** — random/arbitrary action sequences to shake out states no generator designer anticipated. Fuzzing in the browser domain means: generate many action sequences (random clicks, inputs, navigation), execute them against the real page, and let the error channels and invariants judge the result. This is the direct descendant of **Monkey testing**.

**Literature/tool home.**

- **Android Monkey / Monkey testing** is the canonical "randomly exercise the UI" tool: the [UI/Application Exerciser Monkey](https://developer.android.com/studio/test/other-testing-tools/monkey) generates random user events (taps, swipes, keys) against an app and fails on crashes/ANRs. The academic effectiveness question was studied in [On the Effectiveness of Random Testing for Android](https://doi.org/10.1145/3194733.3194742) (also [NJIT preprint](https://web.njit.edu/~ineamtiu/pubs/ast18patel.pdf)): *random* UI exploration finds many genuine crashes but has coverage ceilings — which is precisely why Bombadil layers **weighted** action generators (F2(b)) and invariant checks (F2(a)) on top of raw randomness. Monkey = pure fuzz; Bombadil = guided fuzz.
- **Browser/engine fuzzing** is the lower-layer variant (finding bugs in the *browser/Javascript engine* rather than the app): [DUMPLING — differential JavaScript engine fuzzing](https://doi.org/10.14722/ndss.2025.241411) and [Minerva — browser API fuzzing with dynamic mod-ref analysis](https://dl.acm.org/doi/10.1145/3540250.3549107). These demonstrate the ecosystem's mature fuzzing tooling for Chromium-family engines, the same engines Bombadil drives — but they target the platform, not the app under test.
- **Monkey-style web crawlers** and **curiosity-driven RL** are the "random → guided random" continuum for *web* apps: [Automatic Web Testing Using Curiosity-Driven Reinforcement Learning](https://arxiv.org/pdf/2103.06018).

**Feasibility/notes.** Random exploration is trivially self-hostable and D1/D2-clean, and it is cheap to bolt onto any CDP/Playwright driver. Its value is as the *unknown-unknown* catcher; it should always be paired with invariant/error-channel checks (otherwise random success means nothing). Bombadil's "weighted generator + default actions + fuzz" is effectively *guided* fuzz.

---

## F2(f) — Deterministic system testing: layers, no randomness, no network

**The mechanism.** Random exploration is non-reproducible: the same seed-free run may find a bug once and never again. **Deterministic system testing** re-runs the exploration with **randomness and network variability removed**, in layers, so a failure reproduces deterministically and the team can bisect it like a logic bug. Bombadil's upcoming **Deterministic System Testing** ("run software in layers that remove…") is a direct product-limit of Antithesis's core technology — the company behind Bombadil.

- [Antithesis — How Antithesis works](https://antithesis.com/docs/introduction/how_antithesis_works/) and [Deterministic simulation testing — how it works and when to use it](https://antithesis.com/docs/resources/deterministic_simulation_testing/) — the flagship product: run the whole system under a deterministic virtual environment, control the scheduler/clock/network, and get reproducible results and bug-bisection.
- [So you think you want to write a deterministic hypervisor? (Antithesis)](https://antithesis.com/blog/deterministic_hypervisor/) — the engineering note on *how* the layer that removes nondeterminism is built (deterministic execution of the guest).
- [SE Radio 685 — Will Wilson on Deterministic Simulation Testing](https://se-radio.net/2025/09/se-radio-685-will-wilson-on-deterministic-simulation-testing/) — the talk-length account of the technique (the same lineage as the Bombadil commit-you-code talk) and its philosophy: remove randomness/network so exploration is reproducible.

**Literature/tool home.** Deterministic/systematic testing is the reproducibility fix for all of the above:

- In **model-based / state-machine testing** the "model" *is* the determinism contract: GraphWalker walks a deterministic graph ([GraphWalker](https://graphwalker.github.io/)), and state-machine PBT frameworks run a deterministic sequence per seed (fast-check, QuickCheck). *Within a seed, PBT is already deterministic* — shrinking and re-running require it. See [fast-check Model-Based Testing](https://fast-check.dev/advanced/model-based-testing.md) and the systematic reviews above ([State-based models in MBT](https://doi.org/10.1109/kbei.2017.8324934)).
- **Advances in model-based testing of GUIs** ([Advances in MBT of GUIs — Advances in Computers](https://doi.org/10.1016/bs.adcom.2017.06.004)) and [Automatic GUI Model Generation: State of the Art](https://doi.org/10.1109/issrew.2012.23) survey how GUI models give a *finite, enumerable, reproducible* state space to explore — the conceptual guarantee that lets exploration be re-run layer-by-layer.

**Feasibility/notes.** Full Antithesis-style deterministic hypervisor work is *not* small-team appropriate, but the *principle* is: pin the seed, mock/freeze network and clock in the browser context, and record the exact action/assertion log so any failure can be replayed. For the suite this maps cleanly onto D2 — a local, self-hosted recorder (Playwright trace / CDP log) + seeded PBT gives deterministic reproduction at a fraction of Antithesis's cost.

---

## Relating the whole to model-based testing and state-space exploration

Bombadil sits inside one long intellectual line — **make the state space explicit and explore it mechanically, checking invariants as you go**:

1. **Model-based testing** (Utting/Pretschner/Legeard survey [doi:10.1145/1353673.1353681](https://doi.org/10.1145/1353673.1353681), [state-based-models review](https://doi.org/10.1109/kbei.2017.8324934), [state-based test tools review](https://dl.acm.org/doi/10.1007/s10009-013-0291-0)): a model of the SUT generates tests; Bombadil's extractor makes the "model state" live, and its action generators are the "generate next action" step.
2. **GraphWalker / graph-based generation** ([GraphWalker](https://graphwalker.github.io/), [project](https://github.com/GraphWalker/graphwalker-project), [Examples](https://github.com/jasalguero/GraphWalker-Examples)): explicit finite-state graphs walked for coverage; Bombadil generalizes the "walk" into a *live, per-state* weighted tree — more dynamic, less pre-enumerable, at the cost of needing the browser live.
3. **State-machine testing** ([Advances in GUI MBT](https://doi.org/10.1016/bs.adcom.2017.06.004), [GUI model generation state-of-the-art](https://doi.org/10.1109/issrew.2012.23), Bombadil's own [state-machine counter example](https://antithesishq.github.io/bombadil/browser/3-specification-language.html)): transition legality and invariants over states; the manual's shipped counter-example is Bombadil directly in this category.
4. **Monkey/random testing** ([Android Monkey](https://developer.android.com/studio/test/other-testing-tools/monkey), [effectiveness study](https://doi.org/10.1145/3194733.3194742)): pure random action sequences; Bombadil's *fuzzing* leg; guided generators fix Monkey's coverage ceiling.
5. **End-to-end property tests / Quickstrom** ([Quickstrom — How it works](https://docs.quickstrom.io/en/latest/topics/how-it-works.html), [PLDI 2022 paper — LTL acceptance testing](https://doi.org/10.1145/3519939.3523728), [Ola Wiström's "From Quickstrom to Bombadil"](https://wickstrom.tech/2026-01-28-there-and-back-again-from-quickstrom-to-bombadil.html), [Edinburgh thesis](https://www.pure.ed.ac.uk/ws/portalfiles/portal/282105145/Quickstrom_OCONNOR_DOA25022022_AFV.pdf)): the closest sibling — property specs checked in a live browser, with LTL temporal logic giving "always/eventually" assertions on top of invariants.
6. **CDP / Playwright-driven exploration** ([Playwright actionability](https://playwright.dev/docs/actionability), [playwright_cdp](https://docs.rs/playwright-cdp/latest/playwright_cdp/), [CDP in Playwright](https://www.skakarh.com/blog/playwright-architecture-cdp), [CDP protocol](https://github.com/dreygur/cdp-protocol)): the *transport* every live-browser tool uses — the same Chrome DevTools Protocol (and Playwright, which wraps it) provides extraction (DOM), action dispatch (input), and error channels (`pageerror`/`console`). Bombadil is a browser-level runner on this transport; the suite could reproduce the pattern on Playwright alone.

**The unifying recipe** across all of these: *(model|tree|graph|random) generation of actions → execute against a real browser → extract state → check invariants/error channels → on failure, shrink and (with determinism) reproduce.* Bombadil packages every term of that recipe in one framework.

---

## Suite relevance and feasibility verdict

- **D2 / local-first:** every mechanism here (Playwright/CDP driver, fast-check, GraphWalker, axe-free extractors, error-channel listeners) is self-hostable and runs locally/headless; Antithesis's full deterministic hypervisor is the only heavy item and is optional. Strong D2 fit.
- **D1 / open-source:** all cited tooling is open-source (AGPL/MIT/BSD); Bombadil itself is `@antithesishq/bombadil` on npm. Strong D1 fit.
- **D4 / MCP-GUI feature parity — the killer application.** The live-browser exploration pattern gives a concrete, suite-specific harness for D4: extract a *reference state* once, then generate action sequences and assert the **live GUI** and the **live MCP endpoint** reach and report the same business state with no uncaught errors on either surface. The model-based idea of "implementation must match reference" extends naturally to "API surface must match GUI surface." This is a real design win no single out-of-the-box tool offers without wiring.
- **Applicable surfaces:** Astrographer (document/RAG graph UI — a rich state machine), Emerald (authoring/wizard flows — classic transition-legality subject), Astral (page push/receive states), plus any future Electron/web app in the suite (Horoscope, Mystery, Firmament, Solomon, Zodiac). All are reachable from Provident-Electron (Layer 1).
- **Cost/benefit for a small team:** cheap and high-leverage today — write a Playwright (or Bombadil-action) **guided fuzz** runner with an extractor + console-error channel; that alone buys the unknown-unknown safety net. The costlier buy-ins are (a) full state-machine *modelling* (GraphWalker-style) and (b) a real deterministic-replay layer, both adoptable per-UI where flow legality and D4 parity matter most.

---

## Recommendation tier

**SHOULD** — adopt the *live-browser, generated-action, invariant-checked* posture for the D4 MCP-GUI parity contract and for Astrographer/Emerald/Astral interactive surfaces; build it first on **Playwright/CDP + fast-check** (both mature, self-hostable, shrink today), and add **Bombadil** as a **WATCH/PENDING** candidate once it exits beta and adds auth/setup hooks and shrinking. Treat Monkey-style fuzzing + console/exception error channels as the immediate, cheap unknown-unknown safety net, and seed determinism via pinned-seed PBT + recorded action/assertion traces rather than a full deterministic hypervisor.

---

## Feasibility-at-a-glance table

| Mechanism | Literature/tool home | Primary tooling | Self-host? | Small-team cost | Suite use |
| --- | --- | --- | --- | --- | --- |
| Extractor | Invariant-based UI testing (TU Delft); Quickstrom view model | Bombadil extractors / Playwright DOM eval | Yes | Low-Med | Extract business state for D4 parity assertions |
| Action generators (weighted tree) | Model-based testing; GraphWalker; curiosity-driven RL | Bombadil action generators / fast-check / GraphWalker | Yes | Med | Guide exploration toward checkout/wizard/parity-critical flows |
| Default actions (fwd/back/scroll/click) | Monkey-family; Playwright | `@antithesishq/bombadil/actions`, Playwright | Yes | Low | Baseline exploration without custom generators |
| Error channels | Playwright `pageerror/console`; CDP `Runtime.exceptionThrown` | Playwright / CDP listeners | Yes | Low | Automatic unknown-unknown signal on GUI + MCP |
| Shrinking | QuickCheck; delta debugging; fast-check | fast-check (today), Bombadil (roadmap) | Yes | Low | Short minimal reproductions |
| In-browser fuzzing | Android Monkey; JS-engine fuzzing; guided RL | Bombadil fuzz (roadmap), Playwright + seeded random | Yes | Low-Med | Unknown-unknown coverage sweep |
| Deterministic system testing | Antithesis deterministic simulation; GraphWalker/model determinism | seeded PBT + Playwright traces/CDP logs (Bombadil roadmap) | Yes (lite) | Med | Reproducible exploration + D4 regression gates |

---

## Sources cited

- Bombadil Manual — Extractors: https://antithesishq.github.io/bombadil/browser/3.4.2-extractors.html
- Bombadil Manual — Properties: https://antithesishq.github.io/bombadil/browser/3.4.1-properties.html
- Bombadil Manual — Action generators: https://antithesishq.github.io/bombadil/browser/3.4.4-action-generators.html
- Bombadil Manual — Specification language / state-machine counter example: https://antithesishq.github.io/bombadil/browser/3-specification-language.html
- Bombadil Manual — Reproducing violations: https://antithesishq.github.io/bombadil/browser/2.4-reproducing-violations.html
- Bombadil Manual — Introduction: https://antithesishq.github.io/bombadil/browser/1-introduction.html
- Bombadil Manual — `@antithesishq/bombadil/browser`: https://antithesishq.github.io/bombadil/browser/4.2.3-antithesishqbombadilbrowser.html
- Bombadil Manual — `@antithesishq/bombadil/actions`: https://antithesishq.github.io/bombadil/browser/4.2.2-antithesishqbombadilactions.html
- Bombadil (GitHub): https://github.com/antithesishq/bombadil/
- bombadil-action (GitHub): https://github.com/antithesishq/bombadil-action
- Bombadil "add test case reproduction" PR #177: https://github.com/antithesishq/bombadil/pull/177
- Bombadil overview (DEV.co): https://dev.co/testing/open-source/bombadil
- Quickstrom — How it works: https://docs.quickstrom.io/en/latest/topics/how-it-works.html
- Quickstrom — Specification language: https://docs.quickstrom.io/en/latest/topics/specification-language.html
- Quickstrom site (Wiström / O'Connor): https://owickstrom.github.io/specifying-and-testing-web-applications/
- Quickstrom: Property-based acceptance testing with LTL specifications (PLDI 2022): https://doi.org/10.1145/3519939.3523728
- There and Back Again: From Quickstrom to Bombadil (Wiström): https://wickstrom.tech/2026-01-28-there-and-back-again-from-quickstrom-to-bombadil.html
- Quickstrom (Edinburgh thesis): https://www.pure.ed.ac.uk/ws/portalfiles/portal/282105145/Quickstrom_OCONNOR_DOA25022022_AFV.pdf
- fast-check Model-Based Testing: https://fast-check.dev/advanced/model-based-testing.md
- fast-check (GitHub): https://github.com/dubzzz/fast-check/
- fast-check-frontend: https://github.com/mdubourg001/fast-check-frontend
- GraphWalker: https://graphwalker.github.io/
- graphwalker-project (GitHub): https://github.com/GraphWalker/graphwalker-project
- GraphWalker-Examples: https://github.com/jasalguero/GraphWalker-Examples
- graphwalker-selenium: https://github.com/sajtizsolt/graphwalker-selenium
- GraphWalker java-appium example: https://github.com/GraphWalker/graphwalker-example/blob/master/java-appium/README.md
- Android UI/Application Exerciser Monkey: https://developer.android.com/studio/test/other-testing-tools/monkey
- On the Effectiveness of Random Testing for Android: https://doi.org/10.1145/3194733.3194742 (preprint: https://web.njit.edu/~ineamtiu/pubs/ast18patel.pdf)
- A survey on model-based testing approaches (Utting/Pretschner/Legeard): https://doi.org/10.1145/1353673.1353681
- State-based models in model-based testing: a systematic review: https://doi.org/10.1109/kbei.2017.8324934
- A systematic review of state-based test tools (STTT): https://dl.acm.org/doi/10.1007/s10009-013-0291-0
- Invariant-Based Automatic Testing of Ajax User Interfaces (TU Delft): https://repository.tudelft.nl/file/File_1db0abd8-4c98-4ee1-adae-434ce53dc95b
- Invariant-Based Automatic Testing of Modern Web Applications (TU Delft): https://repository.tudelft.nl/file/File_8802233e-439d-4371-b50c-ffb8e943a16a?preview=1
- Automatic invariant detection in dynamic web applications: http://resolver.tudelft.nl/uuid:df700052-3b1b-4e5c-98f1-5538138e44af
- Advances in Model-Based Testing of Graphical User Interfaces (Advances in Computers): https://doi.org/10.1016/bs.adcom.2017.06.004
- Automatic GUI Model Generation: State of the Art: https://doi.org/10.1109/issrew.2012.23
- Shrinking (Property-Based Testing book): https://propertesting.com/book_shrinking.html
- Test.QuickCheck (Haskell): https://hackage-content.haskell.org/package/QuickCheck-2.18.0.0/docs/src/Test.QuickCheck.html
- Antithesis — Deterministic simulation testing: https://antithesis.com/docs/resources/deterministic_simulation_testing/
- Antithesis — How Antithesis works: https://antithesis.com/docs/introduction/how_antithesis_works/
- So you think you want to write a deterministic hypervisor? (Antithesis): https://antithesis.com/blog/deterministic_hypervisor/
- SE Radio 685 — Will Wilson on Deterministic Simulation Testing: https://se-radio.net/2025/09/se-radio-685-will-wilson-on-deterministic-simulation-testing/
- Playwright — Auto-waiting / actionability: https://playwright.dev/docs/actionability
- playwright_cdp (Rust crate): https://docs.rs/playwright-cdp/latest/playwright_cdp/
- 7 Proven Playwright Architecture Secrets: Master CDP (SKA Karh): https://www.skakarh.com/blog/playwright-architecture-cdp
- CDP protocol (GitHub): https://github.com/dreygur/cdp-protocol
- Automatic Web Testing Using Curiosity-Driven Reinforcement Learning: https://arxiv.org/pdf/2103.06018
- Using Webpage Comparison Method for Automated Web Application Testing with RL: https://doi.org/10.46604/ijeti.2024.14104
- DUMPLING: Fine-grained Differential JavaScript Engine Fuzzing (NDSS 2025): https://doi.org/10.14722/ndss.2025.241411
- Minerva: browser API fuzzing with dynamic mod-ref analysis: https://dl.acm.org/doi/10.1145/3540250.3549107

---

## Limitations

This report covers **F2 only** (the live-browser action-exploration pattern and its literature/tool home). It is grounded on 2026-09-09 web sources; toolchain details may evolve. Bombadil maturity/roadmap claims (beta, no login/setup hooks, shrinking/fuzzing/deterministic-system-testing as upcoming) are sourced from the `00-source-distillation` companion and the manual's public pages. Mapping to the suite is directional and **not** a spec or a decision; this repo holds no tool source and no file-ownership change is proposed here. The D4 parity recommendation is a research lead to be weighed in the spec/decision gates, not a landed decision.
