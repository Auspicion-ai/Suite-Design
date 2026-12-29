# Source Distillation — Bombadil & Property-Based Testing

**Research run:** 2026-09-09-bombadil-pbt
**Report P0:** 00-source-distillation
**Source input:** `Bombadil.md` (Commit Your Code talk notes, 45 lines)
**Prepared by:** source-distillation agent (web-grounded)

---

## 0. Executive summary

This report distills the "Commit Your Code" talk notes on the **Bombadil**
JavaScript/TypeScript property-based testing (PBT) framework into a coherent
concept + tool-capability model, grounded against the current web-accessible
Bombadil sources. Bombadil is confirmed to be the property-based browser/UI
test runner published by **Antithesis** (`antithesishq/bombadil`), distributed
as an npm package (`@antithesishq/bombadil`), with a Rust execution core, a
JS/TS authoring surface, and a live in-browser model of page state.

The report delivers five deliverables: (1) the four-quadrant
testing-epistemology model, (2) an exact example-based-vs-property-based
contrast, (3) the property taxonomy (invariants / temporal / state-machine),
(4) the Bombadil architecture model, and (5) an accurate positioning of
Bombadil (identity, maturity, beta gaps, upcoming features). A short
section ties the model to the Auspicion Suite context (D2 local-first, D4
MCP-GUI parity) and records the handoff/pending implications.

---

## 1. The four-quadrant testing-epistemology model

The talk notes present Bombadil's framing of what a test author actually knows.
Re-arranged:

| Quadrant | Test framing | Epistemic status | Testing action |
| --- | --- | --- | --- |
| **Test results** | what I have *already* tested | **Known knowns** | record / lock in |
| **Test ideas** | what I *still need* to test | **Known unknowns** | plan + execute |
| **Assumptions I didn't need to test** | things I assume but don't probe | **Unknown knowns** | audit; re-examine |
| **Things I haven't thought to test** | blind spots | **Unknown unknowns** | surface via generation |

### 1.1 Relationship to the classic knowns/unknowns epistemology

This is a direct instance of the **Johari‑arena / Rumsfeld** "knowns/unknowns"
knowledge model applied to test coverage:

- **Known knowns** — test results you have observed. These are the safest:
  behaviors already asserted and passing.
- **Known unknowns** — test ideas you can enumerate but haven't yet written or
  run. These are the normal engine of a test backlog.
- **Unknown knowns** — assumptions you *believe* (tacitly or explicitly) but
  have deliberately or negligently not tested. Epistemologically these are
  known-to-you, yet unverified; the risk is **false confidence**, because the
  assumption is treated as a fact without evidence.
- **Unknown unknowns** — failure modes you have not conceived at all. You
  cannot write an example for them (by construction), which is precisely why
  **example-based testing is structurally blind to this quadrant**.

### 1.2 From quadrant to test strategy (coverage heuristics)

- **Example-based testing** can only ever address the top two quadrants: it
  encodes *what the author already knows* (known knowns) and *what the author
  has thought to ask* (known unknowns). It contributes nothing to the lower
  half automatically.
- **Property-based testing** is the epistemic engine that attacks the lower
  half: by generating actions and asserting always‑true properties
  (invariants) rather than hand‑authored examples, it can discover behavior
  the author never enumerated (unknown unknowns) and can falsify assumed
  invariants (unknown knowns).
- The four‑quadrant model is thus both a **coverage heuristic** (which quadrant
  am I feeding?) and a **de‑risking narrative**: move claims across the rows
  from "untested/blind" to "tested" as evidence accumulates. Assumptions you
  "didn't need to test" are a standing invitation to a proofreader/reviewer
  step that re-examines whether each assumption should really be promoted to a
  tested invariant.

---

## 2. Example-based vs. property-based testing (exact contrast)

From the talk notes, the two modes are:

- **Example-based** = "Start here → Do this → Check for this."
  A *single concrete path* is authored: a fixed input/starting state, a fixed
  set of actions, and a concrete assertion on the specific outcome. Coverage is
  exactly the examples you write.
- **Property-based** = "Identify properties that must always be true →
  Attempt actions and check if they break the true property → Iterate until all
  conceived actions have been tested."
  The author declares a *universal invariant*, then lets generation attempt
  many actions that could violate it, iterating until the conceived action space
  is explored.

| Axis | Example-based | Property-based |
| --- | --- | --- |
| Author writes | concrete input → concrete output | must‑always‑be‑true property |
| Action selection | hand-chosen sequence | generated/adversarial exploration |
| Coverage | exactly the authored examples | the conceived action space (weighted, fuzzable) |
| Failure signal | "expected X, got Y" | "invariant violated; here is a counterexample" |
| Blind-spot risk | high (upper quadrants only) | lower, via generation + shrinking |
| Best fitted to | known, deterministic paths | broad behavioral contracts & invariants |

This is a classical and well-documented distinction in the PBT literature;
the talk notes phrase it precisely in the same terms (see the Bombadil
manual's discussion of [properties](https://antithesishq.github.io/bombadil/browser/3.4.1-properties.html), which casts properties as "how the system should behave in general" — the general over the specific).

---

## 3. The property taxonomy

The talk notes give three property kinds, which the manual corroborates:

1. **Invariants** — "what is always true." A relationship that holds in every
   reachable state (e.g., a cart subtotal always equals the sum of line-item
   prices). These are the canonical PBT assertion form.
   See [Properties · Bombadil Manual](https://antithesishq.github.io/bombadil/browser/3.4.1-properties.html).
2. **Temporal properties** — "checks whether things happen during time," e.g.,
   *"the notification should disappear within five seconds."* A bounded,
   time-constrained obligation rather than an always-truth. These require a
   clock/elapse model, not just a state snapshot.
   Grounding: see [How it works](https://antithesishq.github.io/bombadil/browser/1.2-how-it-works.html) and the properties discussion of the manual.
3. **State-machine properties** — legality of *state transitions*: which
   successor states are permitted from a given state, and which actions are
   legal. This constrains the action/traversal space to the system's modeled
   states.
   Grounding: the manual ships a worked
   [state-machine counter example](https://antithesishq.github.io/bombadil/browser/3.6.5-state-machine-counter.html).

The three kinds differ in *what* is being verified: **invariants** verify
state content, **temporal** verify behavior over a time window, and
**state-machine** verify the legality of the reachability graph itself.

---

## 4. The Bombadil architecture model

Assembled from the talk notes and confirmed against the manual:

```
        ┌────────────────────────────────────────────┐
        │   AUTHORING SURFACE  (JS/TS)                │
        │   · npm / yarn package  @antithesishq/...   │
        │   · properties · extractors · action gens   │
        └───────────────────┬────────────────────────┘
                            │
        ┌───────────────────▼────────────────────────┐
        │   EXECUTION CORE  (Rust application)        │
        │   runs on macOS + Linux                     │
        └───────────────────┬────────────────────────┘
                            │ drives
        ┌───────────────────▼────────────────────────┐
        │   LIVE BROWSER (target web app)            │
        │   extracts state · dispatches actions      │
        └───────────────────┬────────────────────────┘
                            │
        ┌───────────────────▼────────────────────────┐
        │   OBSERVABILITY CHANNELS                   │
        │   uncaught exceptions · console warn/error │
        └────────────────────────────────────────────┘
```

### 4.1 Component responsibilities

- **Extractor** — *extracts state from the webpage* (e.g., a subtotal, an
  error banner). This is the observation layer that supplies the current
  state to which action generators react and on which property assertions
  operate.
  Grounding: [Extractors · Bombadil Manual](https://antithesishq.github.io/bombadil/browser/3.4.2-extractors.html).
- **Action generators** — *return a tree of possible actions* on the current
  state; actions are *weighted* so Bombadil preferentially explores the parts
  of the application the author is interested in. The "tree" structure implies
  branching exploration from a given state, not a linear script.
  Grounding: [Action generators · Bombadil Manual](https://antithesishq.github.io/bombadil/browser/3.4.4-action-generators.html).
- **Default actions** — *forward, back, scroll, click on clickables*. A built-in
  baseline motion set that Bombadil can apply even before any custom actions are
  authored. Grounded in the framework's live-browser model
  ([How it works](https://antithesishq.github.io/bombadil/browser/1.2-how-it-works.html),
  [Introduction](https://antithesishq.github.io/bombadil/browser/1-introduction.html)).
- **Error channels** — property violations aside, Bombadil treats *uncaught
  exceptions* and *logged warnings/errors in the console* as failure signals.
  This is a low-cost, high-value observability channel for any web app.
- **Core/type split** — the notes describe a **Rust application** with
  libraries *pullable from npm and yarn*; on the web this maps cleanly to a
  Rust execution/state-search core with a JS/TS authoring surface
  ([Installation](https://antithesishq.github.io/bombadil/browser/2.1-installation.html)).
  Platform scope per the notes: **macOS and Linux**.

### 4.2 The property assertion loop

Combining §2 and §4, the executed loop is:
1. Extract current state (Extractor).
2. Consult action generators → weighted tree of candidate actions.
3. Apply a default or generated action in the live browser.
4. Re-extract state; check every declared property (invariant/temporal/state).
5. On violation → report the failing sequence; on pass → continue until the
   action space is exhausted.

---

## 5. Position of Bombadil (identity, maturity, gaps, roadmap)

### 5.1 What Bombadil actually is

Bombadil is the **property-based testing (PBT) framework for web/UI behavior**
developed by **Antithesis**, published as
[`antithesishq/bombadil`](https://github.com/antithesishq/bombadil/) and
distributed through npm as [`@antithesishq/bombadil`](https://registry.npmjs.org/@antithesishq/bombadil)
(with companion packages such as
[`antithesishq/bombadil-action`](https://github.com/antithesishq/bombadil-action)).
It marries a Rust execution core with a JS/TS authoring surface and drives a
**live browser**, so tests observe and interact with the real rendered page
rather than a mock DOM.

### 5.2 Maturity & beta warning

- Bombadil is explicitly **still in beta / early maturity**; the talk notes
  flag this warning directly, and the project is versioned accordingly on the
  [npm registry](https://registry.npmjs.org/@antithesishq/bombadil) and
  [GitHub releases](https://github.com/antithesishq/bombadil/releases).
- **Documented beta gaps** (from the talk notes):
  - **No login forms** — authentication flows are not yet modeled/supported.
  - **No setup or cleanup forms** — there is no declarative before/after hook
    layer (test fixtures/teardown) at the level other frameworks normalize.
  These are capability gaps, not mere polish; they bound which suite apps can be
  safely exercised today.

### 5.3 Upcoming features (per the talk notes)

- **Custom actions** — author-supplied action generators beyond the defaults
  (forward/back/scroll/click).
- **Shrinking** — "find the minimum number of actions required to find the
  error," i.e., reduce a failing action sequence to a minimal counterexample.
  This is the classic PBT shrink step and materially helps diagnosis.
- **Improved fuzzing** — deeper/adversarial action input generation.
- **Deterministic System Testing** — "run software in layers that remove…"
  (nondeterminism), aligning Bombadil's roadmap with Antithesis's broader
  deterministic-simulation-testing heritage (see
  [SE Radio 685 on deterministic simulation testing](https://se-radio.net/2025/09/se-radio-685-will-wilson-on-deterministic-simulation-testing/)).

---

## 6. Notes for the Auspicion Suite (context hook)

The repo is **architectural-planning only** and does not hold tool source, so
nothing here is patched. Two observations are relevant to future planning:

- **D4 (MCP-GUI parity) + PBT fit:** a web/Electron app whose behavior is
  exercised by a live-browser PBT runner (default click/scroll/nav actions,
  console + exception error channels, temporal properties) is a strong candidate
  for invariant/state-machine contracts — directly mappable to the Astrographer
  and Emerald interactive surfaces from
  from `docs/architecture-overview.md` §4–5.
- **Local-first (D2):** Bombadil's live-browser, self-hostable model is
  compatible with the suite's "if it can be local, it should be local" stance,
  and its early beta + missing login/setup gaps should be recorded as a
  *pending watch item* rather than an adopted dependency. These are planning
  notes; any concrete adoption or tool-change handoff belongs in
  `docs/defects.md` / `docs/HANDOFF.md`.

---

## 7. Limitations

- The talk notes are a 45-line summary; fine-grained API signatures are not
  present and were not re-derived here.
- Web grounding is primary-sourced from the Bombadil manual, the GitHub repo,
  and the npm registry, but Bombadil's beta status means details may evolve;
  maturity and roadmap claims are tied to the cited sources as of 2026-09-09.
- Platform claims (macOS/Linux Rust core, npm/yarn distributability) are taken
  from the talk notes and only lightly corroborated; no tool source was
  inspected in this repo (and it does not hold any).
- The suite-context mapping is directional and does not constitute a spec or a
  decision.

## 8. Sources

- [antithesishq/bombadil (GitHub)](https://github.com/antithesishq/bombadil/)
- [@antithesishq/bombadil (npm registry)](https://registry.npmjs.org/@antithesishq/bombadil)
- [The Bombadil Manual — Introduction](https://antithesishq.github.io/bombadil/browser/1-introduction.html)
- [The Bombadil Manual — How it works](https://antithesishq.github.io/bombadil/browser/1.2-how-it-works.html)
- [The Bombadil Manual — Getting started](https://antithesishq.github.io/bombadil/browser/2-getting-started.html)
- [The Bombadil Manual — Installation](https://antithesishq.github.io/bombadil/browser/2.1-installation.html)
- [The Bombadil Manual — TypeScript support](https://antithesishq.github.io/bombadil/browser/2.2-typescript-support.html)
- [The Bombadil Manual — Properties](https://antithesishq.github.io/bombadil/browser/3.4.1-properties.html)
- [The Bombadil Manual — Extractors](https://antithesishq.github.io/bombadil/browser/3.4.2-extractors.html)
- [The Bombadil Manual — Action generators](https://antithesishq.github.io/bombadil/browser/3.4.4-action-generators.html)
- [The Bombadil Manual — State machine: counter](https://antithesishq.github.io/bombadil/browser/3.6.5-state-machine-counter.html)
- [The Bombadil Manual — bombadil browser test](https://antithesishq.github.io/bombadil/browser/4.1.1-bombadil-browser-test.html)
- [antithesishq/bombadil-action (GitHub)](https://github.com/antithesishq/bombadil-action)
- [SE Radio 685 — Deterministic Simulation Testing](https://se-radio.net/2025/09/se-radio-685-will-wilson-on-deterministic-simulation-testing/)
- [Bombadil releases (GitHub)](https://github.com/antithesishq/bombadil/releases)
