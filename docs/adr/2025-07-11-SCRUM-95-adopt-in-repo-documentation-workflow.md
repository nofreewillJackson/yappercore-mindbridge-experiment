# Adopt in-repo documentation workflow

**Related Ticket:** SCRUM-95  
**Date:** 2025-07-11  
**Status:** Accepted

## Context
- Docs lived in Confluence & Jira comments → drift, no code reviews, offline gaps.
- New contributors lacked access; IDE search never found product/wip decisions.
- Merge conflicts around ADR numbering; no standard scaffolding.

## Decision
We will:
1. Keep **all durable docs** under `docs/` in the repo (`scrum-notes/`, `adr/`, `guides/`).
2. Use template-driven Bash scripts (`yarn new:scrum`, `yarn new:adr`) to scaffold notes.
3. Name ADR files as `YYYY-MM-DD-TICKET-slug.md` to avoid numbering collisions.
4. Require one-line `Status:` updates (`Proposed → Accepted/Superseded`) in the same PR that implements the decision.

## Consequences
- **Pros**  
  - Docs versioned & code-reviewed with implementation.  
  - Grep / IDE search finds tech decisions instantly.  
  - No Jira/Confluence permission hurdles for new/Alzheimer's devs.  
- **Cons**  
  - Slight extra Git churn when `Status:` lines change.  
  - Repo size grows with historic ADRs (mitigated by text-only Markdown).

*Follow-up:* integrate docs checks into CI (e.g., Broken-link linter) if repo size ever becomes an issue.

[See procedural details & additional overview](../guide/00-how-we-use-docs.md)
