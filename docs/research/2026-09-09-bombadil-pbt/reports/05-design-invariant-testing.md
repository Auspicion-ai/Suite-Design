# Design-System Invariant Testing: Making "Properties" Checkable

**Report ID:** `05-design-invariant-testing`
**Research thread:** `2026-09-09-bombadil-pbt`
**Date:** 2026-09-09
**Focus (F5):** Corroborate and deepen the "property-based designing" idea applied to UI/design systems, with emphasis on making design properties *checkable* — tokens & their invariants (contrast/AA, spacing scale, typography scale, layout breakpoints), component-level invariants (always accessible, always labelled, no wrong empty states, semantic HTML), state-machine design (visibility/disabled/loading legality), temporal design properties (animation/toast timing), live-browser exploration of invariants, and the tooling (Storybook interactions/test-runner, Axe/Cypress a11y, Percy/Loki visual regression, fast-check + UI, CSS invariants).
**Grounded against:** live web sources as of 2026-09-09, plus the companion reports `00`–`04` in this thread.
**Suite context:** Auspicion Suite top-level architecture repo (planning-only — no tool source here; tool-change leads map to `docs/defects.md` + `docs/HANDOFF.md`). Constraints D1–D4 apply, notably D1 (open-source first), D2 (local-first) and D4 (MCP-GUI feature parity).

---

## Summary

The Bombadil thesis — *design is a set of always-true invariants, and the job of a design system is to make those invariants checkable and then drive the real rendered UI against them with a generator* — is not hypothetical. It is already the operating model of every serious production design system, expressed through the same component layers enumerated in the talk: invariant checks over **design tokens** (the primitive invariant store), **component-level a11y/semantic invariants**, **state-machine legality**, and **temporal** rules. The distinct value Bombadil adds is its *live-browser explorer*: it runs those invariant checks against the **rendered page across generated action sequences**, rather than only against a static render, source, or Storybook snapshot. For the Auspicion suite this maps cleanly onto a self-hostable, open-source toolchain (fast-check/axe-core/Loki/Style Dictionary/stylelint) and — crucially — onto the suite's own D4 MCP-GUI parity contract, where the "invariant" is that the MCP endpoint and the GUI agree on behavior. The suite already contains a concrete in-repo design-invariant example (the LinkedIn-banner palette + ≥3:1 contrast legibility rule + its `probe.js` contrast probe), which this report uses as the recurring, non-speculative illustration.

---

## F5(a) — Design tokens and their invariants

Design tokens are the natural *primitive invariant layer*: if the token universe (colors, spacing, typography scales, breakpoints) is correct and no rendered value escapes it, a large part of the design-invariant surface is automatically correct. The invariant-making work therefore splits into "validate the token definition" and "constrain every usage to the token universe."

**1. Color contrast as a checkable property (the AA/AAA floor).** Contrast is the textbook always-true design invariant, and it is directly machine-computable from color pairs. WCAG 2.x AA is **4.5:1 (normal text) / 3:1 (large text)**, AAA **7:1 / 4.5:1**; these are ratios any tool can compute from token hex pairs against their *actual* background. The strongest real-world examples compute contrast across the whole token matrix, over solid *and* alpha/derived backgrounds:

- [Daniel Joffe — Unit-testing design tokens for WCAG contrast](https://danieljoffe.com/blog/design-token-contrast-test) — turns the palette into unit tests that compute contrast ratios for every foreground/background pair, failing CI on a violating pair.
- [Daniel Joffe — Test the tokens you demo, not just the ones you ship](https://danieljoffe.com/blog/storybook-preview-token-drift) — checks **Storybook-preview tokens** too, so the design system people actually see in the demo surface doesn't drift from the shipped set.
- [contrast-matrix (gexiro-global) — WCAG color-contrast matrix checker for design tokens](https://github.laiyagushi.com/gexiro-global/contrast-matrix): evaluate tokens over solid, alpha, and derived backgrounds; **worst-case, CI-first, JSON/SARIF** output ([PyPI](https://pypi.org/project/contrast-matrix/)). This is essentially "generate every token-pair combination and assert the contrast property" — a property sweep, not a per-screen audit.
- The suite itself already pins this pattern in [docs/specs/linkedin-banner.md](https://docs.specs/linkedin-banner.md) (11-token palette; legibility rule "all text ink ≥3:1 vs its local background"; `#1b5165`-strength blue ≈2.1:1 banned as text ink — blue reserved for glow/lines/borders), grounded by a measured `branding/tools/probe.js` contrast probe. That is a **declared design invariant with a checker**, exactly the F5 target.

**2. Spacing-scale consistency.** Many systems pin a base unit / modular scale (e.g. 4px or 8px grid). The invariant is "every computed spacing in the rendered component resolves to a member of the scale."

- [design-constraint-validator (CseperkePapp)](https://github.com/CseperkePapp/design-constraint-validator) — a generic "design constraints are code-checkable" library.
- [rhythmguard (stylelint-plugin)](https://github.com/petrilahdelma/stylelint-plugin-rhythmguard) — enforces a vertical-rhythm / spacing-scale invariant at the CSS level.
- [writing-custom-stylelint-rules-for-token-usage](https://www.css-architecture.com/token-scaling-validation-ci-pipelines/stylelint-plugin-configuration/writing-custom-stylelint-rules-for-token-usage/) — a stylelint custom rule that flags raw values off the token system (spacing/radii/type) as violations.

**3. Typography-scale consistency.** Same shape as spacing: a defined type ramp (e.g. step `-2 … +8`) whose members are the only allowed sizes/line-heights.

**4. Layout breakpoint invariants.** "No horizontal scroll at ≤X px," "content reflows at defined breakpoints," "element x stays ≥N px from container edge."

- Real in-repo examples of these as *test files*: [commonly — v2-layout-invariants.test.ts](https://github.com/Team-Commonly/commonly/blob/main/frontend/src/v2/__tests__/v2-layout-invariants.test.ts) and [how-do-i-ai — invariants.spec.ts](https://github.com/how-do-i-ai/how-do-i-ai.github.io/blob/main/tests/audit/invariants.spec.ts) both name layout/audit invariants directly in their filenames.
- [design-scale-check.py](https://github.com/notque/vexjoy-agent/blob/main/scripts/design-scale-check.py) — a scripted scale compliance check, illustrating that these invariants are just executable predicates over computed values.

**Feasibility / license:** all cited tooling is open-source (MIT family) and runs in CI locally — strong D1 + D2 fit. Contrast-matrix and the stylelint/style-dictionary path are fully self-hostable; none requires cloud.

---

## F5(b) — Component-level invariants

Single components are where a11y and semantic invariants concentrate: "this component is always accessible," "this component is always labelled," "this component never renders an empty state incorrectly," "this component always produces semantic HTML." These are *always-true* properties in the Bombadil sense — and they are **static-checkable** (lint) and **runtime-checkable** (axe on rendered/interacted output).

**1. Always labelled.** The `label-has-associated-control` rule of [eslint-plugin-jsx-a11y](https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/blob/HEAD/docs/rules/label-has-associated-control.md) and the broader jsx-a11y suite encode "an interactive element has an accessible name" as enforceable invariants for Provident-UI-style JSX components. [components.build/accessibility](https://www.components.build/accessibility) catalogs the component-a11y invariants design authors should treat as defaults.

**2. Semantic HTML.** Same linter class: `button` not a `div`-on-click, correct `role`, heading-order, landmark structure. Machine-checkable.

**3. Never an incorrect empty state / disabled vs. disabled-focusable.** "A component shown with no data must render its designed empty state (message + CTA), not a blank box" is a property; **"a disabled control must not be reachable by keyboard (or must be, per pattern)"** is a real invariant nuance — Microsoft's [prefer-disabledfocusable-over-disabled](https://github.com/microsoft/eslint-plugin-fluentui-jsx-a11y/blob/main/docs/rules/prefer-disabledfocusable-over-disabled.md) rule exists precisely because the two disabled semantics are *different legal states* with different a11y properties.

**4. Enforced at the system level.** [Enforcing Accessible Component Defaults in a Design System](https://www.web-accessibility-a11y.com/automated-remediation-fixing-patterns/design-system-accessibility-defaults/enforcing-accessible-component-defaults-in-a-design-system/) argues the durable move is to make the *default* render compliant so every instance inherits the invariant, then regression-guard it. That is exactly the Bombadil "iterate until all conceived actions tested" posture applied to a component library.

**Feasibility:** high, self-hosted, and cheap (eslint-plugin-jsx-a11y + axe-core on rendered output). D1/D2 compliant.

---

## F5(c) — State-machine design: visibility / disabled / loading legality

Many components and the flows built from them are best modelled as a finite state machine: `idle → loading → success | error`, drawer `open/closed`, wizard `step n → n+1`, a `disabled` vs `enabled` form, a `visible` vs `hidden` modal with focus trap. The **design invariant is transition legality and reachability** — the UI can never be driven into an illegal state (e.g. a submit button enabled while the form is invalid, both spinners and content visible, a modal "open" with the body still scrollable).

- [fast-check Model-Based Testing](https://fast-check.dev/advanced/model-based-testing.md) and its general [Arbitraries](https://fast-check.dev/docs/core-blocks/arbitraries/) — the model is the reference; the UI must match. [fast-check-frontend](https://github.com/mdubourg001/fast-check-frontend) applies this to frontend components.
- [Proptest State Machine Testing](https://proptest-rs.github.io/proptest/proptest/state-machine.html) — Rust's state-machine PBT runner, the cleanest D2-local, no-cloud reference implementation.
- [XState (stately.ai) testing](https://stately.ai/docs/xstate-test) and [model-based testing](https://stately.ai/docs/testing) — XState is *both* the design-time statechart authoring tool (designer draws legal states/transitions) and the runtime that can be model-based-tested; its [graph](https://stately.ai/docs/graph) API enumerates reachable paths so legal/illegal transitions become checkable. This is the strongest "state machine as design artifact" tool and is self-hostable.
- The companion report `01` already established the academic grounding (TU Delft invariant-based UI testing; InfoQ state-machine UI robustness; Springer statechart validation).

**D4 angle:** a state machine is the ideal *single reference* for the MCP-GUI parity contract. Model the flow once; drive both the live GUI and the live MCP endpoint with the same action generator; assert both reach the same state. This is the Bombadil "live browser explorer" idea re-targeted so the "reference" is explicitly the MCP behavior — a suite-specific high-value use (consistent with `01`'s F1(e) finding).

**Feasibility:** medium-high (the buy-in is behavioural modelling), but XState is open-source and self-hosted; the suite's Emerald (authoring/wizard flows) and Astrographer (document/RAG UI states) are natural subjects.

---

## F5(d) — Temporal design properties

Temporal properties are "true within/after a time window," the ones *static* assertion cannot check: *"a toast must appear within N ms and auto-dismiss within M s," "a spinner must precede a timeout and never persist past it," "an animation must complete within a frame budget," "a loading indicator must appear immediately when a slow action starts."*

- [Testing Toast Notifications and Timing in Playwright (scrolltest)](https://scrolltest.com/playwright-toast-notification-testing/) and [How to Test Toast Notifications with Playwright (Assrt)](https://assrt.ai/t/how-to-test-toast-notifications) — auto-dismiss timing assertions (`appears within X, disappears within Y`) are the canonical **checkable temporal design rule**. Storybook's interaction tests can assert the same `waitFor`/tick semantics against a mounted component.
- [Temporal Assertions: Always, Eventually, Next (ModelPiper)](https://modelpiper.com/blog/temporal-assertions-testing) (cited in `01`) lifts formal temporal operators (always/eventually/until) into assertions, so a design rule reads naturally: "a confirmation *eventually* appears," "a spinner *always* precedes a timeout."
- Animation timing is the same class: assert an element's opacity/transform transitions from initial to final within a budget using the runner's clock/tick control, so animations become property-tested rather than eyeballed.

**Feasibility:** high once a runner exists; the "wait and re-check" is exactly what an automated live-browser runner does that a human reviewer cannot reliably do.

---

## F5(e) — A live-browser explorer checking invariants against real rendered pages

The Bombadil architectural claim is that the *extractor + weighted action generator + properties* loop runs against the **live rendered page**, re-running every invariant after each generated action — which surfaces violations that static audit, Storybook-snapshot, and per-path examples structurally cannot (see `01`'s four-quadrant argument). Two supporting realities are already live:

1. **The axe-scan-over-generated-states pattern.** The most convincing published design case — [Fixing 40+ WCAG Contrast Violations with axe-core and Property-Based Testing](https://andreirepo.com/en/blog/fixing-wcag-contrast-with-axe-core-and-property-based-testing/) (cited in `01`) — is exactly "axe scans *rendered* states, a PBT harness *generates* the states." The cautionary corollary [twelve planted accessibility barriers — axe found two](https://dev.to/thomas_sweet/twelve-planted-accessibility-barriers-axe-found-two-2gnp) shows the static scan alone is incomplete; the *generator* is the missing half.
2. **Audit-style invariant runners over live DOM.** [design-auditor (PashaSchool)](https://github.laiyagushi.com/PashaSchool/design-auditor) audits any public URL in seconds for design inconsistencies; `how-do-i-ai`'s [invariants.spec.ts](https://github.com/how-do-i-ai/how-do-i-ai.github.io/blob/main/tests/audit/invariants.spec.ts) runs an invariant battery against a live page. These approximate Bombadil's live explorer without the action-generation loop.

The full Bombadil model (extract state → weight actions toward the interesting regions → assert properties after each step) remains beta (see `00` distillation: no login/setup hooks). So the practical *today* recipe is: **fast-check (or a lighter loop) generates action sequences → Playwright/Cypress drives the live page → axioscanner + token/geometry checks run after every step.** This is a strict superset of Bombadil's value for a small team, all self-hostable.

---

## F5(f) — Tooling landscape (open-source / local-first)

| Tool | What it checks (invariant class) | License / self-host |
| --- | --- | --- |
| [fast-check](https://github.com/dubzzz/fast-check/) + [frontend](https://github.com/mdubourg001/fast-check-frontend) | Property/state-machine generation; shrinking | MIT; local |
| [Proptest](https://proptest-rs.github.io/proptest/proptest/state-machine.html) | Property/state-machine (Rust) | Apache-2.0/MIT; local |
| [XState / stately.ai](https://stately.ai/docs/testing) | Statechart legality, model-based tests | MIT; local |
| [axe-core](https://storybook.js.org/docs/writing-tests/accessibility-testing) | A11y invariants on rendered/interacted states | MPL-2.0; local |
| [Cypress a11y](https://docs.cypress.io/accessibility/guides/accessibility-automation) | a11y across generated flows | MIT; local |
| [eslint-plugin-jsx-a11y](https://github.com/jsx-eslint/eslint-plugin-jsx-a11y) | Static component a11y/semantic invariants | MIT; local |
| [Storybook Interaction tests / test-runner](https://storybook.js.org/docs/writing-tests/interaction-testing/) | Interaction + timing assertions per component | Storybook open-core (MIT base); local |
| [Storybook Accessibility](https://storybook.js.org/blog/automate-accessibility-tests-with-storybook/) | axe per story | MIT; local |
| [Loki](https://github.com/oblador/loki/) | Visual regression (component screenshots) | MIT (uses Chromium); local/Docker |
| [Percy](https://percy.io/blog/storybook-visual-regression-testing) | Visual regression, per-token/per-component baselines | **Cloud SaaS** (Percy is not local-first — note for D2) |
| [contrast-matrix](https://github.laiyagushi.com/gexiro-global/contrast-matrix) | Full token × background contrast matrix, worst-case, CI-first | open-source; local |
| [Style Dictionary (DTCG)](https://styledictionary.com/info/dtcg/) | Token definition/transform validation (W3C DTCG) | Apache-2.0/MIT; local |
| [w3c-tokens-validator](https://www.npmjs.com/package/@paths.design/w3c-tokens-validator) | W3C Design Tokens schema conformance | npm; local |
| [stylelint + custom rules / rhythmguard](https://www.css-architecture.com/token-scaling-validation-ci-pipelines/stylelint-plugin-configuration/writing-custom-stylelint-rules-for-token-usage/) | CSS-level spacing/rhythm/token invariants | MIT; local |
| [design-constraint-validator](https://github.com/CseperkePapp/design-constraint-validator) | Generic code-level design constraints | open-source; local |

**D2 caveat:** **Percy is a hosted SaaS** — baseline storage, rendering and comparison live in the cloud, which conflicts with "if it can be local, it should be local." **Loki** is the drop-in open-source/local-first alternative (chromium + Docker, baselines committed or stored locally) and is the recommended visual-regression pick for this suite. Everything else in the table runs fully self-hosted.

---

## Suite relevance and feasibility verdict

- **D1 / open-source:** every recommended tool (fast-check, XState, axe-core, Loki, Style Dictionary, stylelint, jsx-a11y, contrast-matrix) is open-source (MIT/Apache/MPL family). Strong fit.
- **D2 / local-first:** all run locally except **Percy** (cloud SaaS) — prefer **Loki** for visual regression. Strong fit otherwise.
- **D4 / MCP-GUI parity:** the state-machine + live-explorer pattern gives the suite its cleanest D4 harness — model a flow once with XState, drive both the live GUI and the live MCP endpoint with the same generator, assert identical states/results. This is the natural way to make "MCP output equals GUI behavior" a *checkable invariant.*
- **Existing in-repo anchor:** [docs/specs/linkedin-banner.md](docs/specs/linkedin-banner.md) already declares a design invariant (11-token palette; legibility ≥3:1 vs local bg; `#1b5165` banned as text ink) with a measured `branding/tools/probe.js` contrast probe. This is a concrete, non-speculative place to deepen using the contrast-matrix / property-sweep approach — and it is the only suite surface today whose "design invariants" are already enumerated.
- **Broader surfaces:** all Electron/web apps share the **Provident UI base** (Provident-Electron = Layer 1), so a single design-invariant layer over the Provident design system pays off across Astrographer, Emerald, Astral, Horoscope, Mystery, etc. **Emerald** (design/authoring studio) is the most natural home for property-based *designing* (it authors UI), and **Astrographer**/'s document/RAG UI states are natural state-machine subjects. Provident-DSL §7 tokens are a pending grammar gap (per [docs/specs/provident-dsl.md](docs/specs/provident-dsl.md)) — token invariants depend on the token/lexer surface being pinned first.
- **Recommendation tier:** **SHOULD** — adopt the design-invariant layer (token contrast/schema + component a11y + state-machine legality + temporal timing) for the shared Provident UI base and the Emerald/Astrographer flows, using the self-hostable baseline (fast-check/axe-core/Loki/Style Dictionary/stylelint/contrast-matrix), with Bombadil parked as **WATCH/PENDING** until beta resolves; prefer Loki over Percy for D2. This corroborates and deepens `01`'s SHOULD and carries the same caveats (directional; not a spec or decision; no tool source in this repo).

---

## Feasibility-at-a-glance

| Invariant class | Property made checkable via | Primary tooling | Self-host? | Cost |
| --- | --- | --- | --- | --- |
| Token contrast | every token pair vs actual bg meets AA/AAA; alpha/derived | contrast-matrix, [Joffe contrast test](https://danieljoffe.com/blog/design-token-contrast-test) | Yes | Low |
| Token schema/conformance | token definition is a valid W3C DTCG graph | Style Dictionary, w3c-tokens-validator | Yes | Low |
| Spacing/typography/rhythm | rendered values on scale; raw values banned | stylelint custom rules, rhythmguard | Yes | Low |
| Layout/baseline invariants | computed geometry across generated configs | invariant test suites, Loki baseline | Yes | Low-Med |
| Component a11y/semantics | always labelled/semantic/accessible | jsx-a11y, axe-core over generated states | Yes | Low-Med |
| State legality | model = reference, UI must match | XState, fast-check, Proptest | Yes | Med-High |
| Temporal (toast/animation) | appears/disappears within window | Storybook interactions, Playwright timing | Yes | Med |
| Visual regression | rendered output vs committed baseline | **Loki** (recommended), [Percy](https://percy.io/blog/storybook-visual-regression-testing) (**cloud — avoid on D2**) | Lok: yes / Percy: no | Low-Med |
| Live-page invariant sweep | generated actions → axe/geometry per step | fast-check + Playwright/Cypress + axe | Yes | Med |

---

## Sources cited

- Bombadil Manual — Properties: https://antithesishq.github.io/bombadil/browser/3.4.1-properties.html
- Bombadil Manual — Action generators: https://antithesishq.github.io/bombadil/browser/3.4.4-action-generators.html
- Unit-testing design tokens for WCAG contrast (Daniel Joffe): https://danieljoffe.com/blog/design-token-contrast-test
- Test the tokens you demo, not just the ones you ship (Joffe): https://danieljoffe.com/blog/storybook-preview-token-drift
- contrast-matrix — WCAG matrix checker: https://github.laiyagushi.com/gexiro-global/contrast-matrix
- contrast-matrix (PyPI): https://pypi.org/project/contrast-matrix/
- Style Dictionary — Design Tokens Community Group: https://styledictionary.com/info/dtcg/
- Writing custom stylelint rules for token usage: https://www.css-architecture.com/token-scaling-validation-ci-pipelines/stylelint-plugin-configuration/writing-custom-stylelint-rules-for-token-usage/
- rhythmguard stylelint plugin: https://github.com/petrilahdelma/stylelint-plugin-rhythmguard
- design-constraint-validator: https://github.com/CseperkePapp/design-constraint-validator
- token-usage.test.ts (Nebutra-Sailor): https://github.com/Nebutra/Nebutra-Sailor/blob/main/tests/architecture/token-usage.test.ts
- v2-layout-invariants.test.ts (commonly): https://github.com/Team-Commonly/commonly/blob/main/frontend/src/v2/__tests__/v2-layout-invariants.test.ts
- invariants.spec.ts (how-do-i-ai): https://github.com/how-do-i-ai/how-do-i-ai.github.io/blob/main/tests/audit/invariants.spec.ts
- design-scale-check.py (vexjoy-agent): https://github.com/notque/vexjoy-agent/blob/main/scripts/design-scale-check.py
- eslint-plugin-jsx-a11y — label-has-associated-control: https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/blob/HEAD/docs/rules/label-has-associated-control.md
- components.build accessibility catalogs: https://www.components.build/accessibility
- FluentUI JSX a11y — prefer-disabledfocusable-over-disabled: https://github.com/microsoft/eslint-plugin-fluentui-jsx-a11y/blob/main/docs/rules/prefer-disabledfocusable-over-disabled.md
- Enforcing accessible component defaults in a design system: https://www.web-accessibility-a11y.com/automated-remediation-fixing-patterns/design-system-accessibility-defaults/enforcing-accessible-component-defaults-in-a-design-system/
- design-auditor (PashaSchool): https://github.laiyagushi.com/PashaSchool/design-auditor
- fast-check — Model-Based Testing: https://fast-check.dev/advanced/model-based-testing.md
- fast-check — Arbitraries: https://fast-check.dev/docs/core-blocks/arbitraries/
- fast-check-frontend: https://github.com/mdubourg001/fast-check-frontend
- fast-check: https://github.com/dubzzz/fast-check/
- PBT with React and fast-check (dev.to): https://dev.to/tobiastimm/property-based-testing-with-react-and-fast-check-3dce
- Proptest — State Machine testing: https://proptest-rs.github.io/proptest/proptest/state-machine.html
- XState / stately.ai — testing: https://stately.ai/docs/testing ; xstate-test: https://stately.ai/docs/xstate-test ; graph: https://stately.ai/docs/graph
- Testing Toast Notifications and Timing in Playwright (scrolltest): https://scrolltest.com/playwright-toast-notification-testing/
- How to Test Toast Notifications with Playwright (Assrt): https://assrt.ai/t/how-to-test-toast-notifications
- Temporal Assertions: Always, Eventually, Next (ModelPiper): https://modelpiper.com/blog/temporal-assertions-testing
- Storybook — Accessibility tests: https://storybook.js.org/docs/writing-tests/accessibility-testing
- Storybook — Automate accessibility tests: https://storybook.js.org/blog/automate-accessibility-tests-with-storybook/
- Storybook tutorials — Accessibility testing: https://storybook.js.org/tutorials/ui-testing-handbook/react/en/accessibility-testing/
- Storybook — Interaction tests / test-runner: https://storybook.js.org/docs/writing-tests/interaction-testing/
- Testing Design Systems with Storybook (HelpMeTest): https://helpmetest.com/blog/testing-design-systems-storybook/
- Loki (visual regression): https://github.com/oblador/loki/ ; config: https://github.com/oblador/loki/blob/master/docs/configuration.md
- Percy — Storybook visual regression: https://percy.io/blog/storybook-visual-regression-testing
- Fixing 40+ WCAG Contrast Violations with axe-core and PBT: https://andreirepo.com/en/blog/fixing-wcag-contrast-with-axe-core-and-property-based-testing/
- Twelve planted accessibility barriers — axe found two: https://dev.to/thomas_sweet/twelve-planted-accessibility-barriers-axe-found-two-2gnp
- Cypress Accessibility — automation principles: https://docs.cypress.io/accessibility/guides/accessibility-automation
- w3c-tokens-validator (npm): https://www.npmjs.com/package/@paths.design/w3c-tokens-validator

---

## Limitations

This report covers **F5 only** (design-system invariant / "making properties checkable"). Grounded on 2026-09-09 web sources; toolchain specifics may evolve. Bombadil maturity and live-explorer mechanics are sourced from the `00` and `02` companions. Suite relevance is directional and is **not** a spec or a decision; this repo holds no tool source. The only change proposed here is a research-lead toward the Provident design-invariant layer — no file-ownership change is claimed.
