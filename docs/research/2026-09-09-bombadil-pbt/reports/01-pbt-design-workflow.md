# Property-Based Designing: Applying PBT to the Design/Product/UI Workflow

**Report ID:** `01-pbt-design-workflow`
**Research thread:** `2026-09-09-bombadil-pbt`
**Date:** 2026-09-09
**Focus (F1):** Applications of property-based testing / designing in the general design, product, and UI workflow.
**Grounded against:** live web sources as of 2026-09-09 (Bombadil manual, fast-check model-based testing, design-token validation, accessibility-automation, visual-regression, invariant-based UI testing, temporal/state-machine testing literature).
**Suite context:** Auspicion Suite top-level architecture repo (planning-only — no tool source here; tool-change leads map to `docs/defects.md` + `docs/HANDOFF.md`). Constraints D1–D4 apply, notably D2 (local-first) and D4 (MCP-GUI feature parity).

---

## Summary

Property-based **designing** inverts the default design-verification posture. Conventional UI work is *example-based*: define a happy path, walk it, check a few screens. Under a property lens, a design is treated as a **set of always-true invariants** (visual, behavioural, structural, accessibility, state-legality) and the test harness *generates and attempts adversarial flows* that would violate them. This is exactly the Bombadil model (extractor + weighted action generator + property assertions) applied to design intent rather than only to code. The value is that the generator attacks the two quadrants example-based workflows structurally never reach — the "unknowns." For a small self-hostable team this is highly feasible because the practice mostly layers on existing stack pieces: design tokens, axe-core, visual-regression baselines, state machines, and a PBT runner (fast-check or Bombadil) — none of which require a cloud dependency (D2) and all of which are open-source (D1).

---

## F1(a) — What "property-based designing" means

Property-based testing as a general discipline is: *state a property that must always hold, then let a tool generate inputs/actions to try to break it, shrinking failures to their essential core.* When applied to **design**, the same loop takes shape:

- **Example-based (default UI workflow).** "Start here → do this → check for this." A concrete path is scripted and asserted (a smoke test of a specific screen state). It proves one path works; it cannot prove a class of paths won't break a property. This is widely noted as the structural blind spot of example-based GUI testing.
- **Property-based.** "Identify properties that must always be true → attempt actions and check whether they break the property → iterate until conceived actions have been tested." The emphasis moves from *what should happen on this path* to *what must be true on every reachable path.*

Web grounding:

- [Property-Based Testing as a Design Tool](https://rafaelfiume.blog/2026/01/04/property-based-testing-as-a-design-tool/) explicitly argues PBT is a *design* technique, not just a test technique: forcing a team to name invariants up front clarifies the product contract before implementation.
- [Invariant-Based Automatic Testing of Ajax User Interfaces](https://repository.tudelft.nl/file/File_1db0abd8-4c98-4ee1-adae-434ce53dc95b) (TU Delft) is a canonical academic treatment: automatic UI testing that generates actions and checks user-interface invariants after every step, rather than asserting a single expected screenshot.
- The [Bombadil Manual — Properties](https://antithesishq.github.io/bombadil/browser/3.4.1-properties.html) and [Action generators](https://antithesishq.github.io/bombadil/browser/3.4.4-action-generators.html) pages codify the mechanism: *properties* are the assertions, *action generators* are weighted functions returning a tree of candidate actions that favor the regions of the app you care about. This is the reference implementation of "design as invariant + adversarial exploration."
- [fast-check Model-Based Testing](https://fast-check.dev/advanced/model-based-testing.md) demonstrates the *model* (reference behaviour the UI is required to match) as the invariant source; [fast-check-frontend](https://github.com/mdubourg001/fast-check-frontend) is a concrete library applying fast-check's runners to frontend interaction.

**Feasibility for a small self-hostable team:** high. The conceptual lift is documentation + review discipline; the tooling is all AGPL/MIT/BSD (D1) and runs locally in the browser or a headless runner (D2). The main cost is writing the property library and the extractor/action-generator layer.

---

## F1(b) — How designers/design systems encode invariants and test them automatically

Design systems are natural invariant stores. A design system **is** a set of always-true constraints (token ranges, spacing scales, color-contrast floors, layout rules, accessibility defaults, component-state legality); the job is to make those constraints machine-checkable and continuously tested. Concrete, tool-supported categories:

### 1. Design tokens (the primitive invariant layer)
Tokens encode the allowed universe (never a raw hex outside a `color/` token, never a spacing value off the 4px scale, etc.). When tokens are the single wire format, *validating the tokens* is validating a large fraction of the design invariant surface.

- [Validate Design Tokens with JSON Schema in CI](https://www.css-architecture.com/token-scaling-validation-ci-pipelines/json-schema-validation-for-tokens/validating-design-tokens-against-json-schema-in-ci/) and the parent [JSON Schema Validation for Design Tokens](https://www.css-architecture.com/token-scaling-validation-ci-pipelines/json-schema-validation-for-tokens/) — encode the token *shape* (types, ranges, references) as a schema and enforce it in CI.
- [@paths.design/w3c-tokens-validator](https://www.npmjs.com/package/@paths.design/w3c-tokens-validator) — a W3C Design Tokens validator runnable in CI.
- [design-token-kit/design-token-kit](https://github.com/design-token-kit/design-token-kit) — a toolkit around token definition/consumption.
- [Visual Regression & Token Drift](https://www.css-architecture.com/token-scaling-validation-ci-pipelines/visual-regression-token-drift/) — catches "token drift" (components silently using values outside the token system) via visual checks, which is an invariant: *every rendered value is a derived token value.*
- [Visual regression testing for design tokens and component libraries](https://pagebolt.dev/blog/visual-regression-design-tokens) — treating the rendered output of a token change as an assertion surface.

### 2. Accessibility as an invariant (axe-core + property-based generation)
Accessibility rules are textbook *always-true* invariants ("a `<button>` must have an accessible name," "every `<img>` must have alt," "text/background must meet WCAG contrast," "focus must be visible"). Crucially, they are **checkable properties**, which makes them ideal for property-based generation rather than per-screen manual audit.

- [Accessibility automation principles — Cypress Accessibility](https://docs.cypress.io/accessibility/guides/accessibility-automation) and [Maximize coverage](https://docs.cypress.io/accessibility/guides/maximize-coverage) — run axe-core rules across *generated/interacted* states, not just one static render.
- [Accessibility in Design Systems: Testing and Enforcement](https://alexmayhew.dev/blog/accessibility-design-systems) — encoding a11y rules as a tested, enforced layer of the design system.
- [Design-System Accessibility Defaults](https://www.web-accessibility-a11y.com/automated-remediation-fixing-patterns/design-system-accessibility-defaults/) and [Regression Prevention After A11y Fixes](https://www.web-accessibility-a11y.com/automated-remediation-fixing-patterns/regression-prevention-after-fixes/) — bake a11y defaults into the design system so the default render is compliant, then prevent regressions.
- [Fixing 40+ WCAG Contrast Violations with axe-core and Property-Based Testing](https://andreirepo.com/en/blog/fixing-wcag-contrast-with-axe-core-and-property-based-testing/) — the clearest real-world PBT-for-design example: axe-core *scans* states while a PBT harness *generates the states*, hunting out contrast violations that static audits miss.
- [Twelve planted accessibility barriers — axe found two](https://dev.to/thomas_sweet/twelve-planted-accessibility-barriers-axe-found-two-2gnp) — a caution: a static scan is necessary but not sufficient, which is precisely why the *generation* side (property-based) matters; the invariant checker alone is incomplete without the generator.

### 3. Layout/geometry invariants
Layout rules (e.g. "content never overflows its container," "all elements align to the grid," "no horizontal scroll on a target viewport") are checkable per-render properties. They appear in visual-regression and token-drift pipelines and are enforced by asserting computed geometry across many generated configurations rather than a handful.

**Feasibility for a small self-hostable team:** high. Token JSON-Schema validation, axe-core, and visual-regression baselines are each a single self-hosted CI step over existing open-source tools. The PBT increment (generating many combinations and running axe/geometry assertions over them) is the same toolchain with a loop in front of it.

---

## F1(c) — The four-quadrant knowns/unknowns heuristic as a design-review coverage tool

The talk's testing epistemology maps a design effort onto a 2×2 known/unknown grid:

| | **Known** | **Unknown** |
|---|---|---|
| **Known** (we know we have it) | **Known knowns** — tested results; validated happy paths | **Known unknowns** — test ideas; listed risks we still must test |
| **Unknown** (we don't know we have it) | **Unknown knowns** — assumptions we never challenged | **Unknown unknowns** — things we never thought to test |

This is the Rumsfeld/Johari lens, widely formalized as the [Rumsfeld Matrix](https://www.theuncertaintyproject.org/tools/rumsfeld-matrix) and [Known-Unknown Matrix](https://stephen.fm/known-unknown-matrix/) in strategy/risk practice, and here it is re-applied to **design-review coverage**:

- **Example-based UI work is structurally confined to the top two quadrants.** It validates known paths (known knowns) and can be extended to specified edge cases (known unknowns), but it never *discovers* that an assumption was wrong (unknown known) or that an entire flow class was unimagined (unknown unknown) — it lacks any generative discovery force.
- **Property-based designing attacks the bottom two quadrants.** By asking "what must always be true?" and generating actions, it surfaces assumptions as candidate invariants — and *explicitly writing an assumption down makes it a known unknown*, then a *tested* known known. The act of naming invariants is the mechanism that drains the "unknown knowns" quadrant.
- In a **design-review context**, the four quadrants become a lightweight audit rubric before/after each review gate: produce a table of *tested results, open test ideas, assumptions not yet challenged, and unimagined coverage*. The value is process-level, not tooling-level: it forces explicit naming and coverage accounting.

**Feasibility:** essentially free. This is a documentation/meeting practice (one table in a design spec). It has high leverage because it integrates directly with the suite's spec-gate and review-gate culture.

---

## F1(d) — Invariant, temporal, and state-machine properties expressed as design rules

The Bombadil manual's property taxonomy generalizes directly into design rules:

**1. Invariants — "always true."**
The bulk of design-system checks above: a token value is always in the palette; a11y rule always holds in every state; a component's name is always unique; a nav item's target never 404s. Expressed as a design rule: *for every reachable render, invariant X holds.*

**2. Temporal properties — "true within/after a time window."**
These govern time-constrained behaviour that static assertions cannot check. Examples from the talk ("notification disappears within five seconds") and the wider literature:

- [How to Test Toast Notifications with Playwright](https://assrt.ai/t/how-to-test-toast-notifications) — asserting auto-dismiss timing, a classic temporal property.
- A concrete toast test [NotifyToast.test.tsx](https://github.com/mukiwu/tempo-term/blob/3e247898/src/components/NotifyToast.test.tsx) and the Playwright generation tooling [playwright-testgen](https://github.com/ohanedan/playwright-testgen).
- [Temporal Assertions: Always, Eventually, Next](https://modelpiper.com/blog/temporal-assertions-testing) — formal temporal operators (always, eventually, until) lifted into test assertions, which lets a design rule read naturally: "a confirmation message *eventually* appears," "a spinner *always* precedes a timeout, never after."

Temporal design rules are the ones that most reward a PBT/automated runner, because "wait and re-check" is otherwise done ad hoc by a human.

**3. State-machine properties — "transition legality" and "reachability."**
Many UIs are best modelled as a finite state machine (form states, wizard steps, drawer open/closed, auth flows). State-machine properties state *which transitions are legal* and assert the UI can never be driven into an illegal or dead state.

- [fast-check Model-Based Testing](https://fast-check.dev/advanced/model-based-testing.md) — the canonical "model = reference state machine, UI must match" approach; actions that would leave the model are pruned or flagged.
- [State Machine testing — Proptest](https://proptest-rs.github.io/proptest/proptest/state-machine.html) — the Rust ecosystem's state-machine PBT runner, a good model for a D2-local, no-cloud dependency.
- [Robust Engineering: User Interfaces You Can Trust with State Machines — InfoQ](https://www.infoq.com/articles/robust-user-interfaces-with-state-machines/) — design-time value of modelling UI as a state machine, including *legal/illegal transition* thinking.
- [Testing Graphical User Interfaces with model-based/state-model techniques](https://www.utupub.fi/server/api/core/bitstreams/dd4d7c28-876c-45fe-8377-ab72f98ceba9/content) (academic) and [A method for testing and validating executable statechart models](https://link.springer.com/article/10.1007/s10270-018-0676-3) — richer formal treatments.

For a design workflow, the state machine becomes the *design artifact*: the designer draws the flow as states/transitions, the tester turns it into the legality model, and the generator explores reachable state spaces to find dead-ends or illegal transitions — matching exactly how Bombadil ships its [state-machine counter example](https://antithesishq.github.io/bombadil/browser/3-specification-language.html).

**Feasibility:** medium-high. Invariant checks reuse axe/token/visual-regression tooling (high). State-machine modelling is a larger design-behavior buy-in but is self-hostable and open-source (fast-check or Proptest). Temporal assertions are straightforward once a runner exists.

---

## F1(e) — Where this plugs into a design workflow (spec → property capture → automated exploration → iteration)

The PBT-for-design loop maps cleanly onto existing stages and onto the Auspicion gate topology:

1. **Spec / design decision.** The designer or reviewer writes intent as prose + a small number of *candidate invariants* (the four-quadrant table from F1(c) is part of this). This pairs naturally with the suite's spec-gate and decision records.
2. **Property capture.** Candidate invariants graduate to *enforced properties*, expressed in the right layer:
   - structural: design-token JSON Schema + token-drift visual checks;
   - accessibility: axe-core rules run across generated states;
   - behavioral/state: fast-check or Bombadil model-based/state-machine properties;
   - temporal: always/eventually/within-window assertions.
3. **Automated exploration.** An action generator (Bombadil) or a model-based runner (fast-check) drives the live/rendered UI through generated action sequences, re-running all captured invariant checks after each step (this is exactly the TU Delft *and* Bombadil model). This replaces a fixed suite of screenshots with an open-ended adversarial sweep.
4. **Iteration.** Failures surface as *counter-examples*: the generator returns the minimal action sequence that broke the invariant (Bombadil's future shrinking feature; fast-check shrinks today). Each counter-example is triaged: fix the implementation, or the *property itself was wrong* (a design decision — which leads back to the decision record and possibly a SUPERSEDED decision row).
5. **Guard.** The captured properties become the permanent regression gate, run after every change — analogous to adding a property layer to the suite's trio gate.

Supporting real-world confirmations: the axe+PBT contrast case ([Andrei Repo](https://andreirepo.com/en/blog/fixing-wcag-contrast-with-axe-core-and-property-based-testing/)), Storybook's interaction-testing/design-system testing guidance ([HelpMeTest — Testing Design Systems with Storybook](https://helpmetest.com/blog/testing-design-systems-storybook/), [Storybook interaction testing](https://storybook.js.org/docs/writing-tests/interaction-testing/)), and multi-brand visual-QA baselines ([Ramotion — Visual QA for Multi-Brand Systems](https://www.ramotion.com/blog/multi-brand-visual-qa-systems/)) all illustrate "property layer + generated/interacted sweep + baseline as guard" in production design systems.

---

## Suite relevance and feasibility verdict

- **D2 / local-first:** every cited tool (axe-core, JSON-Schema validators, fast-check, Proptest, visual-regression baselines, Bombadil live browser) runs fully self-hostable; nothing requires cloud. Strong D2 fit.
- **D1 / open-source:** all are open-source (MIT/BSD/AGPL). Strong D1 fit.
- **D4 / MCP-GUI parity:** a property/action layer that exercises the *live* GUI against a *live* MCP endpoint is the natural harness for D4 parity — the generator can drive both surfaces and assert their behaviours agree (the model-based "UI must match reference" idea extended to "MCP output must equal GUI behaviour"). This is a genuine, suite-specific high-value angle.
- **Applicable surfaces:** Astrographer (document/RAG UI state machine), Emerald (authoring/wizard flows), Astral (page-push/receive states) are all natural state-machine+invariant subjects. Bombadil itself remains a **pending watch item** (beta, no login/setup hooks) per the `00` distillation — fast-check/proptest + axe + token-schema is the lower-risk baseline today, with Bombadil the candidate once stable.
- **Cost/benefit for a small team:** the token-schema, axe, visual-regression, and temporal layers are cheap and high-leverage; state-machine/model-based modelling is the costliest buy-in and should be adopted per-UI where flow legality and D4 parity matter most.

---

## Recommendation tier

**SHOULD** (adopt the invariant-capture + generated-exploration posture for Astrographer/Emerald interactive surfaces) with Bombadil adoption parked as **WATCH/PENDING** until it exits beta; use fast-check + axe + token JSON-Schema + visual-regression as the immediate, self-hostable baseline.

---

## Feasibility-at-a-glance table

| Layered practice | Invariant type tested | Primary tooling | Self-host? | Small-team cost |
| --- | --- | --- | --- | --- |
| Design-token schema validation | Structural (token universe) | w3c-tokens-validator, JSON Schema ([CSS Architecture](https://www.css-architecture.com/token-scaling-validation-ci-pipelines/json-schema-validation-for-tokens/)) | Yes | Low |
| Token-drift / visual regression | Visual geometry / token consistency | visual-regression baseline ([CSS Architecture token drift](https://www.css-architecture.com/token-scaling-validation-ci-pipelines/visual-regression-token-drift/), [Ramotion](https://www.ramotion.com/blog/multi-brand-visual-qa-systems/)) | Yes | Low-Med |
| Accessibility invariant sweep | a11y always-true rules | axe-core + generated states ([Andrei Repo](https://andreirepo.com/en/blog/fixing-wcag-contrast-with-axe-core-and-property-based-testing/), [Cypress a11y](https://docs.cypress.io/accessibility/guides/maximize-coverage)) | Yes | Low-Med |
| State-machine legality / model parity | Transition legality, MCP↔GUI parity | fast-check model-based / Proptest ([fast-check](https://fast-check.dev/advanced/model-based-testing.md), [Proptest](https://proptest-rs.github.io/proptest/proptest/state-machine.html)) | Yes | Med-High |
| In-browser adversarial exploration | All invariants over generated flows | Bombadil (beta) ([manual](https://antithesishq.github.io/bombadil/browser/3.4.4-action-generators.html)) | Yes | Med (adopt post-beta) |

---

## Sources cited

- Bombadil Manual — Properties: https://antithesishq.github.io/bombadil/browser/3.4.1-properties.html
- Bombadil Manual — Action generators: https://antithesishq.github.io/bombadil/browser/3.4.4-action-generators.html
- Bombadil Manual — Specification language / state-machine example: https://antithesishq.github.io/bombadil/browser/3-specification-language.html
- Property-Based Testing as a Design Tool: https://rafaelfiume.blog/2026/01/04/property-based-testing-as-a-design-tool/
- Invariant-Based Automatic Testing of Ajax User Interfaces (TU Delft): https://repository.tudelft.nl/file/File_1db0abd8-4c98-4ee1-adae-434ce53dc95b
- fast-check Model-Based Testing: https://fast-check.dev/advanced/model-based-testing.md
- fast-check-frontend: https://github.com/mdubourg001/fast-check-frontend
- fast-check: https://github.com/dubzzz/fast-check/
- Proptest state-machine testing: https://proptest-rs.github.io/proptest/proptest/state-machine.html
- Validate Design Tokens with JSON Schema in CI: https://www.css-architecture.com/token-scaling-validation-ci-pipelines/json-schema-validation-for-tokens/validating-design-tokens-against-json-schema-in-ci/
- JSON Schema Validation for Design Tokens: https://www.css-architecture.com/token-scaling-validation-ci-pipelines/json-schema-validation-for-tokens/
- @paths.design/w3c-tokens-validator: https://www.npmjs.com/package/@paths.design/w3c-tokens-validator
- design-token-kit: https://github.com/design-token-kit/design-token-kit
- Visual Regression & Token Drift: https://www.css-architecture.com/token-scaling-validation-ci-pipelines/visual-regression-token-drift/
- Visual regression for design tokens / component libraries (PageBolt): https://pagebolt.dev/blog/visual-regression-design-tokens
- Accessibility in Design Systems: Testing and Enforcement (Alex Mayhew): https://alexmayhew.dev/blog/accessibility-design-systems
- Design-System Accessibility Defaults: https://www.web-accessibility-a11y.com/automated-remediation-fixing-patterns/design-system-accessibility-defaults/
- Regression Prevention After A11y Fixes: https://www.web-accessibility-a11y.com/automated-remediation-fixing-patterns/regression-prevention-after-fixes/
- Fixing 40+ WCAG Contrast Violations with axe-core and PBT (Andrei Repo): https://andreirepo.com/en/blog/fixing-wcag-contrast-with-axe-core-and-property-based-testing/
- Twelve planted accessibility barriers — axe found two: https://dev.to/thomas_sweet/twelve-planted-accessibility-barriers-axe-found-two-2gnp
- Cypress Accessibility — automation principles: https://docs.cypress.io/accessibility/guides/accessibility-automation
- Cypress Accessibility — maximize coverage: https://docs.cypress.io/accessibility/guides/maximize-coverage
- How to Test Toast Notifications with Playwright: https://assrt.ai/t/how-to-test-toast-notifications
- NotifyToast.test.tsx: https://github.com/mukiwu/tempo-term/blob/3e247898/src/components/NotifyToast.test.tsx
- playwright-testgen: https://github.com/ohanedan/playwright-testgen
- Temporal Assertions: Always, Eventually, Next (ModelPiper): https://modelpiper.com/blog/temporal-assertions-testing
- Robust UIs You Can Trust with State Machines (InfoQ): https://www.infoq.com/articles/robust-user-interfaces-with-state-machines/
- Testing GUIs with model-based techniques: https://www.utupub.fi/server/api/core/bitstreams/dd4d7c28-876c-45fe-8377-ab72f98ceba9/content
- A method for testing/validating executable statechart models (Springer): https://link.springer.com/article/10.1007/s10270-018-0676-3
- Rumsfeld Matrix (Uncertainty Project): https://www.theuncertaintyproject.org/tools/rumsfeld-matrix
- Known-Unknown Matrix (Stephen.fm): https://stephen.fm/known-unknown-matrix/
- Testing Design Systems with Storybook: https://helpmetest.com/blog/testing-design-systems-storybook/
- Storybook interaction testing: https://storybook.js.org/docs/writing-tests/interaction-testing/
- Visual QA for Multi-Brand Systems (Ramotion): https://www.ramotion.com/blog/multi-brand-visual-qa-systems/

---

## Limitations

This report covers **F1 only** (design-workflow applications). It is grounded on 2026-09-09 web sources; toolchain details may evolve. Bombadil maturity claims are sourced from the `00-source-distillation.json` companion. Suite relevance is directional and is **not** a spec or a decision; this repo holds no tool source. No file-ownership change is proposed here.
