# Tool Feedback — `@agent-harness/bulk-research`: Required Fixes for the Authoring Agent

- **Document ID**: `TOOL-FEEDBACK-BULK-RESEARCH-FIXES-001`
- **Purpose**: feedback for the agent that authored the `@agent-harness/bulk-research`
  package, detailing two bugs in the shipped `workflow-body.js` that prevented the
  workflow from running, plus the exact fixes applied to get it working. The
  canonical package must incorporate these fixes.
- **Date**: 2026-09-08
- **Context**: running the bulk-research workflow (P0→P7) on the agent-memory
  notes for the Auspicion Suite, focused on Familiar and its integrations.

---

## 1. Summary

The shipped `workflow-body.js` could not run the pipeline at all until two bugs
were fixed:

1. **`slug` ReferenceError** — the authoring agent's P2/P3 fallbacks reference a
   `slug` variable that the body never defines. The workflow aborted with
   `ReferenceError: slug is not defined` before P1 completed.
2. **Unconditional `model`/`provider` passing** — the body passed
   `model: model, provider: provider` to the `agent()` hook at three call sites.
   This failed two ways: `model: undefined is not JSON data` when the args omit
   them, and `NO_ADAPTER` ("no adapter registered for provider X") when they are
   provided, because the workflow worker thread has no adapter registered for any
   provider override.

Both fixes are applied in the working copy. The canonical package must
incorporate them.

---

## 2. Fix 1 — `slug` ReferenceError

### Root cause

The args section reads `args.slug` inline for run-id generation but never binds a
`slug` variable:

```js
const runId = args.runId ?? generateRunId(new Date(), args.slug);  // args.slug inline
const paths = buildRunPaths(runId);
const projects = args.projects || [];
const notes = args.notes || '';
const model = args.model;
const provider = args.provider;
```

The P2 and P3 fallbacks reference `slug` directly:

```js
// P2 fallback
const topics = topicResult !== null && Array.isArray(topicResult.topics)
  ? topicResult.topics
  : [{ id: 'T1', title: slug, keyword: slug, uncertainty: false }];  // ← slug undefined

// P3 fallback
const levelsArr = levelResult !== null && Array.isArray(levelResult.levels)
  ? levelResult.levels
  : [{ id: 'T1', title: slug, level: 1, dependencies: [] }];  // ← slug undefined
```

### Error

```
ReferenceError: slug is not defined
    at workflow:bulk-research:508:117
```

### Fix

Define `slug` alongside the other args:

```js
const runId = args.runId ?? generateRunId(new Date(), args.slug);
const slug = args.slug;   // ← ADD THIS
const paths = buildRunPaths(runId);
const projects = args.projects || [];
const notes = args.notes || '';
const model = args.model;
const provider = args.provider;
```

---

## 3. Fix 2 — conditional `model`/`provider` passing

### Root cause

The body unconditionally passed `model: model, provider: provider` to the
`agent()` hook at three call sites. Two failure modes:

1. **`undefined` is rejected.** When `model`/`provider` are not in `args`, they
   are `undefined`, and the `agent()` hook's option validation rejects them:
   ```
   agent() options must be plain JSON data — agent() options.model: undefined is not JSON data
   ```
2. **`NO_ADAPTER` for any provider override.** When `model`/`provider` ARE
   provided (e.g. `provider: "cloud"`, or even the correct session provider
   `provider: "ollama-cloud"`), the child agents fail because the workflow worker
   thread has **no adapter registered for any provider override**:
   ```
   This turn failed
   no adapter registered for provider "ollama-cloud"
   NO_ADAPTER
   ```

**Key insight.** The workflow's `agent()` hook runs child agents in a separate
worker thread that does not have the LLM provider adapters registered (unlike the
main session). So *any* `provider` override fails with `NO_ADAPTER`, and
`undefined` is rejected by validation. The **only** working configuration is to
**not pass `model`/`provider` at all**, letting each child agent use its own
default (which is registered in the child context).

### Fix

Conditionally pass `model`/`provider` only when actually provided (non-undefined).
When absent, the child agents use their default. Applied at all three call sites.

**Call site 1 — `runAgent` (the wrapper used by P1–P7):**

```js
async function runAgent(prompt, opts, invariant) {
  const schema = opts.schema;
  const phase = opts.phase;
  const label = opts.label;
  let feedback = '';
  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    const agentOpts = { schema: schema, phase: phase, label: label };
    // ONLY pass model/provider when actually provided.
    if (model !== undefined) agentOpts.model = model;
    if (provider !== undefined) agentOpts.provider = provider;
    const result = await agent(prompt + feedback, agentOpts);
    if (result !== null) return result;
    feedback = feedbackFor(schema, invariant);
  }
  return null;
}
```

**Call site 2 — P0 web-probe (direct `agent()` call):**

```js
const probeOpts = {
  schema: { /* ... */ },
  phase: 'P0',
  label: 'web-probe',
};
if (model !== undefined) probeOpts.model = model;
if (provider !== undefined) probeOpts.provider = provider;
const probe = await agent('You are the web-probe preflight agent. ...', probeOpts);
```

**Call site 3 — ingest-log docs-persister (direct `agent()` call):**

```js
const ingestLogOpts = {
  schema: { /* ... */ },
  phase: 'P6',
  label: 'docs-persister',
};
if (model !== undefined) ingestLogOpts.model = model;
if (provider !== undefined) ingestLogOpts.provider = provider;
await agent('You are the docs-persister agent. Append this ingest attempt ...', ingestLogOpts);
```

---

## 4. Why this matters for the canonical package

- The **shipped `workflow-body.js` still has both bugs** — the `slug`
  ReferenceError and the unconditional `model: undefined` / `NO_ADAPTER` failure.
  The workflow cannot run at all until Fix 1 is applied, and cannot produce
  research until Fix 2 is applied.
- The `args` contract (`{ runId?, slug, notes, projects, model?, provider? }`) is
  fine — the issue is purely how the body forwards `model`/`provider` to the
  `agent()` hook. The conditional guard makes the body robust to both "no
  model/provider" and "a provider override that isn't registered in the worker
  thread."

---

## 5. Additional observation (not a fix, a gap)

The workflow persisted **reports + run-summary + ingest-log** to disk, but **not**
`manifest.json`, `notes/`, `topics.json`, or `levels.json` — those intermediate
artifacts are only returned in the workflow's return value. If the authoring agent
wants the full `docs/research/<run-id>/` layout on disk, the docs-persister agents
(or the workflow) need to write those too.

---

## 6. Verification

After applying both fixes and running with `args = { slug, notes, projects }`
(no `model`/`provider`), the workflow completed successfully:

- `degraded: false` (web search available)
- All phases P0–P7 complete
- 5 research levels (L1–L5) all complete
- No gap markers, no escalations
- 12 research reports persisted (each `.md` + `.json`) + `run-summary.md` +
  `ingest-log.jsonl` under `docs/research/2026-09-08-agent-memory/`
