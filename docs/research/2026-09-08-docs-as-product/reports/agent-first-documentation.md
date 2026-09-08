# Agent-First Documentation: llms.txt, MCP, and Markdown-Copyable Pages

**Angle:** Agent-first documentation (llms.txt, MCP, markdown-copyable)

**Date:** 2026-09-08
**Research series:** docs-as-product (source: *Why We Should View Docs as a Product*, Chris Nowicki)
**Report id:** `agent-first-documentation`

---

## Angle

The source notes argue that documentation's primary reader has shifted from
humans to **agents**, and that the agent loop is *find docs → read docs → act on
docs*. The notes' "make it reachable" prescription names three concrete
mechanisms: **llms.txt**, **MCP**, and **pages that can copy as markdown**. This
report web-grounds those three claims and applies them to the Auspicion Suite's
D4 MCP-GUI parity constraint, its MCP surfaces, and its live-scenario/greens
gates.

---

## Findings

### F1 — llms.txt is a lightweight, de-facto-standard discovery file, not a formal spec

The `/llms.txt` convention (proposed by Jeremy Howard / AnswerDotAI) is a
plain-text file at a site's root that lists the site's most important
documentation pages, each with a one-line description, so an LLM can decide which
pages to fetch. It is deliberately simple: a title, a summary, and a list of
`Markdown: <url> <description>` lines. A companion `/llms-full.txt` holds the
concatenated full text of those pages for agents that want everything in one
fetch. The convention is **not** an IETF/W3C standard — it is a community
convention with a reference implementation and a growing set of parsers and
adopters. The source notes' "Sole Source of Truth / Access paths: llm.txt,
llms-full.txt" maps directly onto this.

Key nuance from the field: **adoption ≠ readership.** An Ahrefs study of 137K
sites found that ~97% of published `llms.txt` files are never actually fetched
by agents. The file is a *discovery affordance*, not a guarantee of traffic; its
value depends on the pages it points to being genuinely agent-readable and on
the file being kept current. This is a "make it reachable" enabler, not a
silver bullet.

### F2 — MCP is the structured, tool-level documentation-and-action surface

The Model Context Protocol (MCP) is an open protocol that standardizes how
applications expose **resources** (data/docs an agent can read), **tools**
(actions an agent can invoke), and **prompts** to LLMs. For documentation
specifically, MCP's **resources** surface is the agent-facing equivalent of a
docs site: a server exposes named resources (often markdown) that an agent can
read, and can advertise them via resource templates and list operations. MCP
**tools** are the "act on docs" half of the loop — the agent reads a resource,
then invokes a tool to act. This is exactly the source notes' agent loop
(find → read → act) made concrete: llms.txt is the *find*, MCP resources are the
*read*, MCP tools are the *act*.

### F3 — Agent-friendly docs are a distinct discipline with concrete best practices

The agent-docs ecosystem (Prisma's "Make Your Docs Agent-Ready", the
agent-ecosystem/agent-docs-spec, Geodocs' agent-ready checklist) converges on a
set of practices:

- **Markdown-first, copyable content.** Pages must be fetchable as clean
  markdown (not buried in JS-rendered HTML or behind login walls) so an agent
  can read them without a browser.
- **Parity between human and agent surfaces.** The same content reachable by a
  human should be reachable by an agent (llms.txt index + MCP resources), and
  the same *actions* should be reachable by both (GUI + MCP tools). This is
  precisely the source notes' "docs as product" and the suite's D4.
- **Self-contained, low-context pages.** Agents lack the outside/preexisting
  context a human brings, so each page must be self-contained: state
  preconditions, fail-states, exact signatures, and cross-references inline
  rather than assuming prior knowledge. This mirrors the source notes' "agents
  lack context outside documentation, amplifying errors from poor
  documentation."
- **Ownership + CI.** Docs need an owner and automated validation (tone linting,
  accuracy verification against API contracts) — the source notes' "docs must
  have an owner" and "CI tooling for doc publish."

### F4 — The agent loop is the design target, and it is measurable

The source notes frame the loop as *find → read → act*. The web-grounded
version adds that this loop is **observable**: track what is searched, what is
found, what is not found (the notes' "learning and user feedback"). The
agent-docs ecosystem treats agent-readability as a testable property — you can
run an LLM against your docs and verify it can find, read, and act. This maps
directly onto the suite's blind-greens and live-scenario gates: those gates are
the mechanism for proving the agent loop works against the actual build.

---

## Suite Application

### A1 — llms.txt as the suite's "make it reachable" discovery layer

The suite's top-level architecture repo and each tool's docs should publish a
`/llms.txt` (and `/llms-full.txt`) at the canonical docs root. For the
top-level repo, the index should point at the per-concern contracts
(`docs/specs/*.md`), the architecture overview, the integration matrix, and the
active decisions — each with a one-line description so an agent can pick the
right page. For each tool, the index should point at that tool's spec and its
greens/live-scenario artifacts. This is a **SHOULD** (see Recommendation): it is
cheap, additive, and directly implements the notes' "make it reachable," but it
is a discovery affordance whose value depends on the pages being agent-readable
(F1's adoption-vs-readership caveat).

### A2 — MCP resources as the "read docs" surface, MCP tools as the "act" surface

D4 already mandates MCP-GUI parity for every non-security feature. The
web-grounded framing sharpens this: the suite's MCP surfaces (provisional in
`astrographer.md` §4.5, `astral.md` §4.5, `zodiac.md` §4.5) should be split into
**resources** (readable documentation/data) and **tools** (actions), matching the
agent loop. Today the provisional MCP surfaces enumerate only *tools*; they do
not yet enumerate *resources*. Adding a resources surface (e.g. an
`astrographer_get_document` resource that returns a document as markdown, or a
`zodiac_get_target_graph` resource) would make the "read docs" half of the loop
first-class and would strengthen D4 parity (a human reads a doc in the GUI; an
agent reads the same doc as an MCP resource).

### A3 — Markdown-copyable pages as the parity substrate

The suite's docs are already markdown (`docs/specs/*.md`), which is the
agent-friendly substrate. The gap is *reachability*: the docs live in a repo,
not necessarily at a served, copyable URL. Astral (the wiki/publishing host) is
the natural place to serve these as markdown-copyable pages — a published
Astrographer document pushed to Astral should be fetchable as clean markdown
(not just rendered HTML), so an agent can read it. This ties the docs-as-product
angle to the flagship Astrographer→Astral push flow (edge #2) and to D4.

### A4 — The live-scenario/greens gates are the agent-loop verification

The suite's blind-greens and live-scenario gates already implement the agent
loop's *verification*: a fresh agent reads the docs only, then acts against the
live build. The web-grounded addition is to make the *find* step explicit and
tested too — i.e. the live-scenario runner should start from the llms.txt index
(not a pre-pointed spec path) to prove an agent can *discover* the right docs,
not just read a doc it was handed. This closes the loop end-to-end and directly
addresses F1's "97% never read" failure mode (a file that is never fetched is
useless).

### A5 — Ownership + CI for docs (the notes' "docs as product")

The suite's process already assigns doc ownership (SpecWriter, Proofreader,
Documentation reviewer roles) and CI-style validation (the trio gate, the
proofreader gate). The web-grounded addition is a **docs-accuracy lint**: a
check that every `docs/specs/*.md` cross-reference resolves, that section
numbers cited elsewhere exist, and that the llms.txt index points only at
existing files. This is cheap and prevents the "stale citation" class of defect
the proofreader gate already hunts.

---

## Recommendation

**Tier: SHOULD**

Adopt agent-first documentation as a first-class, low-cost layer on top of the
existing D4 parity and gate machinery. Concretely:

1. **Publish `/llms.txt` + `/llms-full.txt`** at the top-level docs root and at
   each tool's docs root, indexing the per-concern specs, the architecture
   overview, the integration matrix, and the active decisions. (SHOULD — cheap,
   additive, directly implements "make it reachable"; value depends on the
   pages being agent-readable.)
2. **Add an MCP *resources* surface** alongside the provisional MCP *tools* in
   `astrographer.md` §4.5, `astral.md` §4.5, and `zodiac.md` §4.5, so the "read
   docs" half of the agent loop is first-class and D4 parity is strengthened.
   (SHOULD — this is the highest-leverage change; it makes the agent loop
   concrete and testable.)
3. **Serve published docs as markdown-copyable pages** via Astral (edge #2), so
   an agent can fetch a published Astrographer document as clean markdown.
   (SHOULD — ties the angle to the flagship push flow.)
4. **Make the live-scenario gate start from the llms.txt index**, proving the
   agent can *discover* the right docs, not just read a doc it was handed.
   (SHOULD — closes the loop end-to-end and addresses the "97% never read"
   failure mode.)
5. **Add a docs-accuracy lint** to the trio/CI gate: verify cross-references
   resolve, section numbers exist, and the llms.txt index points only at
   existing files. (NICE — cheap, prevents stale-citation defects.)

**Not recommended (PARKED/DISCARD):** Do not treat llms.txt as a traffic
guarantee or invest in it ahead of the pages being agent-readable (F1's
adoption-vs-readership caveat). Do not build a separate agent-docs site or
proprietary format — the suite's markdown specs + MCP resources already provide
the substrate; a parallel format would be redundant.

---

## Sources

- [The /llms.txt file, v2 – llmstxt.org](https://llmstxt.org/)
- [AnswerDotAI/llms-txt (reference implementation)](https://github.com/AnswerDotAI/llms-txt)
- [llms.txt format: complete spec reference – llmtxt.info](https://llmtxt.info/llms-txt-format/)
- [How llms.txt works: file structure, syntax, parsing – llmtxt.info](https://llmtxt.info/how-it-works/)
- [MCP specification — server resources (2024-11-05) – modelcontextprotocol.io](https://modelcontextprotocol.io/specification/2024-11-05/server/resources)
- [MCP server concepts (2025-11-25) – modelcontextprotocol.io](https://modelcontextprotocol.io/docs/2025-11-25/learn/server-concepts)
- [MCP specification (2025-11-25) – modelcontextprotocol.io](https://modelcontextprotocol.io/specification/2025-11-25)
- [MCP specification — server tools (2025-06-18) – modelcontextprotocol.io](https://modelcontextprotocol.io/specification/2025-06-18/server/tools.md)
- [How to Make Your Docs Agent-Ready: llms.txt, Parity, MCP – Prisma](https://www.prisma.io/blog/make-your-docs-agent-ready)
- [agent-ecosystem/agent-docs-spec](https://github.com/agent-ecosystem/agent-docs-spec)
- [Agent-Ready Documentation Checklist – Geodocs.dev](https://geodocs.dev/ai-agents/agent-ready-documentation-checklist)
- [We Analyzed 137K Sites: 97% of llms.txt Files Never Get Read – Ahrefs](https://ahrefs.com/blog/llmstxt-study/)
- [AI-Ready Documentation with MCP and llms.txt – documentation.ai](https://documentation.ai/solutions/ai-ready-documentation)
- [2025 State of llms.txt Adoption: Industry Report – LLMS Central](https://llmscentral.com/blog/llms-txt-adoption-report-2025)
- [llm-ready docs – GitBook](https://gitbook.com/docs/getting-started/llm-ready-docs)
- [llms.txt adoption – Frank Sauerburger](https://frank.sauerburger.io/2025/09/03/llms-txt-adoption.html)
