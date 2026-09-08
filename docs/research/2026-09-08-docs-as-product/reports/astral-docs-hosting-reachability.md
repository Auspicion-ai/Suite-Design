# Astral: Documentation Hosting + Reachability

**Angle:** How the "docs as a product" principles apply to Astral specifically — the suite's locally-runnable webhost that hosts documentation as wiki pages (receives Provident-graph pushes from Astrographer, serves them to an internal network). Web-grounded: self-hosted documentation hosting, llms.txt on hosted docs, MCP for hosted content. Applied to Astral: how the notes' "make it reachable" (llms.txt, MCP, markdown-copyable pages) maps to Astral's serving model and its MCP surface.

---

## Findings

The source notes ("Why We Should View Docs as a Product", Chris Nowicki) argue that documentation is now read as much by **agents** as by humans, that "bad docs become bad actions" because agents lack outside context, and that docs must be treated as a product with an owner, CI tooling, and a feedback loop. The notes' concrete "make it reachable" prescription is a triad: **llms.txt, MCP, and pages that can copy as markdown**, plus a "sole source of truth" with access paths `llm.txt` / `llms-full.txt`. Web research grounds each of these against Astral's serving model.

### F1 — llms.txt is the de-facto standard for agent reachability, but it is a *discovery* file, not a content store

The `llms.txt` convention (a plain-text file at a site root that lists the site's most useful markdown pages for LLM consumption, with a companion `llms-full.txt` for the full concatenated content) is the emerging standard for making a documentation site reachable to agents. The spec is maintained at [llmstxt.org](https://llmstxt.org/) and the reference implementation lives in [AnswerDotAI/llms-txt](https://github.com/AnswerDotAI/llms-txt). The format is deliberately simple: a header, an optional H1, and a list of markdown links with one-line descriptions. The notes' "sole source of truth" with access paths `llm.txt` / `llms-full.txt` maps directly onto this: `llms.txt` is the index, `llms-full.txt` is the canonical full-text bundle.

**Critical caveat from the data:** an [Ahrefs study of 137K sites](https://ahrefs.com/blog/llmstxt-study/) found that **97% of llms.txt files are never read** by crawlers, and [llmtxt.info's adoption analysis](https://llmtxt.info/llms-txt-adoption/) shows adoption is still low and concentrated in a few large platforms. [Mintlify's "what is llms.txt"](https://www.mintlify.com/blog/what-is-llms-txt) breaks down the skepticism: llms.txt is a *convention*, not a standard, and its value depends on whether the consuming agents/crawlers actually honor it. **Implication for Astral:** llms.txt is cheap and worth shipping, but it must not be the *only* reachability mechanism — it is a discovery index, not a substitute for MCP or markdown-copyable pages.

### F2 — Markdown-copyable pages are the content layer that llms.txt points at

The notes' "pages that can copy as markdown" is the content that llms.txt indexes. The industry pattern (Vercel's [make your documentation readable by AI agents](https://vercel.com/kb/guide/make-your-documentation-readable-by-ai-agents) and its [markdown-access agent resources](https://vercel.com/docs/agent-resources/markdown-access)) is to serve a clean, plain-markdown representation of each page at a stable URL (e.g. `page.md` or a `?format=markdown` variant), free of navigation chrome, so an agent can fetch and parse it directly. [Gitbook's LLM-ready docs](https://gitbook.com/docs/getting-started/llm-ready-docs) and [docsalot's AI-readable docs guide](https://docsalot.dev/blog/how-to-make-your-docs-ai-readable) make the same point: the markdown form is the agent-facing representation of the page, and it should be a first-class output, not a scrape of the HTML. The [Agent-Ready Documentation Checklist](https://geodocs.dev/ai-agents/agent-ready-documentation-checklist) frames this as a pre-publish audit: every page should have a machine-readable, self-contained markdown form.

### F3 — MCP is the strongest reachability mechanism for *hosted* content, and it is already Astral's native surface

MCP (Model Context Protocol) is the mechanism by which an agent *retrieves* hosted content on demand rather than crawling it. The [MCP server concepts](https://modelcontextprotocol.io/docs/2026-07-28/learn/server-concepts) and the [official MCP servers registry](https://github.com/modelcontextprotocol/servers) establish the pattern: a documentation server exposes read tools (list/read) that an agent calls directly. Concrete implementations confirm this is a solved problem: [langchain-ai/mcpdoc](https://github.com/langchain-ai/mcpdoc) is a docs MCP server, and [tenequm/llms-txt-mcp](https://github.com/tenequm/llms-txt-mcp) serves llms.txt content over MCP. [documentation.ai's AI-ready documentation](https://documentation.ai/solutions/ai-ready-documentation) explicitly pairs MCP with llms.txt as the two complementary reachability layers. **Implication for Astral:** Astral already has a provisional MCP surface (D4) — the reachability question is not "add MCP" but "make the existing MCP surface serve the hosted documentation in agent-consumable form."

### F4 — Self-hosted documentation/wiki platforms are converging on AI-readability as a feature

Astral's category — a self-hosted, intranet wiki/publishing host — is well-populated, and the leading open-source platforms are adding AI-readability. [BookStack](https://www.github.com/BookStackApp/BookStack), [Wiki.js](https://github.com/requarks/wiki), and [Docmost](https://github.com/docmost/docmost/) are the reference self-hosted wiki hosts. The pattern across them: markdown as the canonical content form, stable per-page URLs, and increasingly an export/API surface for agents. This grounds Astral's design: a self-hosted doc host that *lacks* a markdown/agent surface is now the exception, not the norm.

### F5 — "Docs as a product" is an ownership + CI + feedback discipline, not just a serving format

The notes' product framing (an owner, agenting tooling, CI tooling for tone/accuracy, and a learning/feedback loop) is corroborated by the industry. [Cherryleaf's documentation-product-management analysis](https://www.cherryleaf.com/2025/10/documentation-product-management-why-the-ai-era-demands-a-new-discipline/) argues the AI era demands a new documentation-product-management discipline. [The single-source-of-truth framing](https://f1technicalauthoring.co.uk/2026/05/12/documentation-as-a-single-source-of-truth/) reinforces the notes' "sole source of truth" — canonical docs with defined access paths. The source talk itself is documented at [the CYC26 session page](https://www.commityourcode.com/sessions/documentation-in-the-age-of-ai-why-docs-are-a-product-kuteeiof80z1ega2nt). For Astral specifically, this means the *host* should expose the reachability surface (llms.txt, markdown, MCP) and, where feasible, the usage/feedback signals (what is searched/found/not found) — the notes' "learning and user feedback" loop.

---

## Suite Application

Mapping the notes' "make it reachable" triad onto Astral's serving model and MCP surface:

### A1 — llms.txt / llms-full.txt as a first-class serving artifact (MUST)

Astral serves PUBLISHED units at `GET /<slug>` (`docs/specs/astral.md` §4.1, `astral-mvp-design.md` §5.4). The notes' "sole source of truth" access paths (`llm.txt` / `llms-full.txt`) map cleanly onto Astral's site root. **Recommendation:** Astral should generate and serve `GET /llms.txt` (an index of PUBLISHED units as markdown links with one-line descriptions) and `GET /llms-full.txt` (the concatenated full markdown of all PUBLISHED units) at the site root. This is a *serving* concern, not SEO: it should be part of the minimal serving contract, not parked under the DEFERRED SEO item (`astral-mvp-design.md` §8.2). Because it is derived from PUBLISHED units, it is automatically consistent with the 4-state machine (DRAFT/UNPUBLISHED/DELETED units never appear) and with the idempotent push model.

### A2 — Markdown-copyable pages via the existing Provident-SSR markdown adapter (MUST)

The notes' "pages that can copy as markdown" is the content layer llms.txt points at. **Key enabler already in the suite:** Provident-SSR is described as having "server-side HTML **and markdown (for agent use)** adapters" (`docs/architecture-overview.md` §4.1, `docs/integration-matrix.md` §3.1). Astral is built on Provident-SSR (Layer 1). **Recommendation:** serve each PUBLISHED unit in a clean markdown form at a stable URL (e.g. `GET /<slug>.md` or `GET /<slug>?format=markdown`), rendered by the existing markdown adapter, free of navigation chrome. This is the agent-facing representation of the page and the target of the llms.txt links. It is cheap (the adapter exists) and it is the single highest-leverage reachability addition.

### A3 — MCP surface: make hosted content retrievable in agent-consumable form (SHOULD)

Astral's provisional MCP surface (`docs/specs/astral.md` §4.5, `astral-mvp-design.md` §5.9) already includes `astral_get_unit` (returns a unit's metadata and graph) and `astral_list_units`. **Recommendation:** ensure the MCP surface returns the hosted documentation in agent-consumable form — either `astral_get_unit` returns the markdown rendering, or a read-only `astral_get_unit_markdown` tool is added. This is D4 parity: the markdown-copyable page (A2) is the GUI form, the MCP tool is the agent form. It is read-only and non-security, so it is not a carve-out. This directly implements the notes' "MCP" leg of the triad and matches the mcpdoc/llms-txt-mcp pattern (F3). The MCP surface stays PROVISIONAL per decision MCP-SURFACE-DEFERRED, so this is a pin to reconcile at implementation, not a locked contract change.

### A4 — Reachability is a partial substitute for the DEFERRED Solomon search (NICE)

Solomon cross-instance search is DEFERRED in the minimal pass (`astral-mvp-design.md` §6.4). For *agents* specifically, llms.txt + MCP + markdown pages (A1–A3) partially fill the discovery gap that Solomon would provide for humans: an agent can discover and retrieve Astral's hosted docs without a peer-network search. This does not replace Solomon (which serves humans and cross-instance discovery), but it means the minimal pass is not agent-blind. Worth noting in the Solomon deferral rationale.

### A5 — Docs-as-product feedback loop is PARKED (analytics is DEFERRED)

The notes' "learning and user feedback" loop (track what is searched/found/not found, capture feedback and ship it) is a real product principle, but Astral's minimal pass explicitly DEFERS analytics (`astral-mvp-design.md` §8.7). **Recommendation:** park the full feedback/analytics loop (PARKED), but record it as a follow-on: when analytics lands, it should include agent-reachability signals (llms.txt fetches, markdown-page fetches, MCP read calls) so the doc host can observe what agents find and what they miss. This keeps the notes' product-owner discipline without expanding the minimal scope.

---

## Recommendation

**Tier: MUST** (for the reachability surface), with a SHOULD and a PARKED component.

- **MUST — llms.txt / llms-full.txt generation** (A1): serve `GET /llms.txt` and `GET /llms-full.txt` at the site root, derived from PUBLISHED units. Cheap, consistent with the state machine, and the notes' explicit "sole source of truth" access path.
- **MUST — markdown-copyable pages** (A2): serve each PUBLISHED unit as clean markdown via the existing Provident-SSR markdown adapter. This is the content layer llms.txt points at and the highest-leverage reachability addition.
- **SHOULD — MCP retrieval of hosted content** (A3): ensure the MCP surface returns hosted docs in agent-consumable (markdown) form, for D4 parity with the markdown page. Reconcile at implementation (MCP surface is PROVISIONAL).
- **NICE — note reachability as a partial Solomon substitute** (A4): document that llms.txt/MCP/markdown partially fill the agent-discovery gap while Solomon is deferred.
- **PARKED — docs-as-product feedback/analytics loop** (A5): park the usage/feedback loop until analytics lands; then include agent-reachability signals.

**Net:** Astral is already well-positioned to satisfy the notes' "make it reachable" triad because (a) it is built on Provident-SSR, which already has a markdown-for-agents adapter, and (b) it already has a provisional MCP surface. The gap is not new infrastructure — it is exposing the existing markdown rendering as a first-class serving artifact (llms.txt + markdown pages) and ensuring the MCP surface returns that same content. This is a small, high-value addition to the minimal serving contract and should not be deferred with SEO.

---

## Sources

- https://llmstxt.org/
- https://github.com/AnswerDotAI/llms-txt
- https://llmtxt.info/llms-txt-format/
- https://llmtxt.info/llms-txt-adoption/
- https://ahrefs.com/blog/llmstxt-study/
- https://www.mintlify.com/blog/what-is-llms-txt
- https://vercel.com/kb/guide/make-your-documentation-readable-by-ai-agents
- https://vercel.com/docs/agent-resources/markdown-access
- https://gitbook.com/docs/getting-started/llm-ready-docs
- https://docsalot.dev/blog/how-to-make-your-docs-ai-readable
- https://geodocs.dev/ai-agents/agent-ready-documentation-checklist
- https://modelcontextprotocol.io/docs/2026-07-28/learn/server-concepts
- https://github.com/modelcontextprotocol/servers
- https://github.com/langchain-ai/mcpdoc
- https://github.com/tenequm/llms-txt-mcp
- https://documentation.ai/solutions/ai-ready-documentation
- https://www.commityourcode.com/sessions/documentation-in-the-age-of-ai-why-docs-are-a-product-kuteeiof80z1ega2nt
- https://www.cherryleaf.com/2025/10/documentation-product-management-why-the-ai-era-demands-a-new-discipline/
- https://f1technicalauthoring.co.uk/2026/05/12/documentation-as-a-single-source-of-truth/
- https://www.github.com/BookStackApp/BookStack
- https://github.com/requarks/wiki
- https://github.com/docmost/docmost/
