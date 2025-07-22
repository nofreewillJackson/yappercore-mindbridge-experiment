

Relevant ADR: 
[Adopt in-repo documentation workflow](../adr/2025-07-11-SCRUM-95-adopt-in-repo-documentation-workflow.md)

---
# How We Use Docs

This repo keeps **all durable knowledge** inside the `docs/` tree so new contributors can ramp up quickly and decisions never get lost in Slack or PR threads.

| Folder              | Purpose                                                                                                                                                                                                                                                                                                                                           | When to add something                                                                                                                                               |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `docs/scrum-notes/` | **Short-lived dev logs** tied to a Jira / Scrum ticket. Think of these as “build diaries.”                                                                                                                                                                                                                                                        | Every PR that *closes* a ticket should create or update a log.                                                                                                      |
| `docs/adr/`         | **Architecture Decision Records** – capture any choice that changes the system’s *structure, constraints, or long-term commitments*. Each ADR explains:<br>• Context & forces driving the choice<br>• Alternatives considered<br>• The decision and rationale<br>• Consequences (trade-offs, follow-ups)<br>• Status (accepted, superseded, etc.) | Whenever multiple viable options exist and the outcome will frame future work—e.g., picking a database, queue system, auth scheme, SSR policy, or testing strategy. |
| `docs/guides/`      | **Step-by-step playbooks** for repeatable tasks (release process, regenerating GraphQL types, etc.).                                                                                                                                                                                                                                              | After you’ve done something twice and know you’ll do it again.                                                                                                      |
|                     |                                                                                                                                                                                                                                                                                                                                                   |                                                                                                                                                                     |


Clarified the roles: Scrum note is your daily "work diary," while the ADR is the permanent "book of law." The context from here can be the rough draft for the ADR
Scrum Notes can be messy, non-standard. It's a log that shows the context of what happened that lead to this task and the actions listed, even if unsuccessful or you crashed out. Sections can even be removed if the developer wishes so.

The doc workflow is not trying to micro-manage you. You can be as lazy and rough as you want `just can't wrong`- anti-information is worse than no information. The point is there was a paper-trail even if half-assed.

<details>
<summary> (Click to show) Expanded justification for: "Why in-repo docs vs Confluence/Jira" </summary>
Versioned with code: Docs live in the same commits and branches, so they can’t drift out of sync.

Code-reviewed: Every change to an ADR or guide goes through PR review alongside the implementation.

Instantly discoverable: A single IDE or grep search finds both code and docs meaning no context-switch to a web browser.

Branch-accurate snapshots: Checking out any tag or branch automatically gives you the exact docs for that release.
</details>


---

## Workflow Cheat-sheet

1. ### If your PR closes a Jira ticket  
   - Copy the SCRUM note template and fill it in.

2. ### If you make a non-obvious architectural decision  
   - Write an ADR summarising context → decision → consequences.

3. ### If you automate or document a multi-step process  
   - Add or update a guide in `docs/guides/`.

---


## Run These Commands

```bash
# 1) Scaffold a SCRUM Note
#    Prompts for ticket ID and description

yarn new:scrum    # runs scripts/new-scrum-note.sh

# 2) Scaffold an ADR
#    Prompts for ticket ID and description

yarn new:adr   # script prompts: e.g. ticket ID → SCRUM-1234, short desc → select-postgres


```


>You may (encouraged) to run your draft through an LLM to **fix grammar and formatting only**! **do not** ask it to generate new content or decisions.
