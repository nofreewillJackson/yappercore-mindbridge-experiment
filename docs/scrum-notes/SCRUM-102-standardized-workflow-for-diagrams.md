# Standardized workflow for diagrams

[Relevant ADR](../adr/2025-07-21-SCRUM-102-workflow-for-version-controlled-diagrams.md)

## 🗓️ [2025-07-21] SCRUM-102

## 🎯 Objectives
- Finalize a clear, version-control-friendly workflow for adding diagrams to our repository.
- Draft the official ADR for this new standard so the whole team can align.

## 🧠 Problem / Context
- Our docs need diagrams, but I was worried about using standard images like PNGs because they are binary files that bloat the Git repository over time. The process for creating, storing, and reviewing diagrams was completely undefined.

## 🛠️ Actions & Decisions
- Confirmed **SVG** is the right format because it's text-based (XML) and Git handles it efficiently.
- Initially got stuck on the problem of messy text diffs from GUI editors like Excalidraw.
- **Decision:** The breakthrough was realizing the review process should focus on the **visual diff** that GitHub and VS Code extensions provide. The messy code diff is just "proof of work" and can be mostly ignored.
- **Decision:** Chose **Excalidraw** as the standard tool because it's FOSS and its `.excalidraw` source files are also text-based (JSON), making the entire workflow Git-friendly.
- Debated where to store the files (`docs/diagrams` vs `docs/assets`).
- **Decision:** Settled on `docs/assets/diagrams/` as the most organized and future-proof structure.
- **Decision:** Created a prefix-based naming convention (`adr-[ID]-...`) to keep the assets folder easy to navigate and to link diagrams to their source documents.
- Started drafting the ADR and got confused about its similarity to my notes.
- **Action:** Clarified the roles: this note is my daily "work diary," while the ADR is the permanent "book of law." The context from here can be the rough draft for the ADR.
- **Action:** Completed the final draft of the ADR to be proposed to the team.

## ✅ Learnings & Next Steps
### Learnings
- The key to "docs as code" isn't just picking a tool, but defining the entire workflow around it (storage, naming, and especially the review process).
- The distinction between a temporary work log (like this) and a permanent decision record (ADR) is what prevents documentation from becoming redundant.
- Scrum Notes can be messy, non-standard. It's a log that shows the context of what happened that lead to this task. Sections can even be removed if the developer wishes so.
- The Excalidraw ecosystem is more powerful than I first thought. The ability to embed the source in the SVG is a game-changer for a "docs-as-code" workflow.

### Next Steps
Problem: Why VS Code shows my file as a plain SVG instead of opening the Excalidraw editor.

Payload somehow disappears after clicking export.

```html
<!-- svg-source:excalidraw -->
<!-- payload-type:application/vnd.excalidraw+json -->
<!-- payload-version:2 -->
<!-- payload-start -->
    …compressed JSON of every element…
<!-- payload-end -->
```

Therefore it's an arbitrary SVG not recognized by Excalidraw. This isn't a trivial bug. 


We needed our `.excalidraw.svg` exports to be:

1. Editable and theme‑aware in VS Code  
2. Snug to the drawing (no large blank margins)  
3. Transparent background for clean static embeds  

The following `.vscode/settings.json` achieves this:

```jsonc
// .vscode/settings.json
{
  "excalidraw.image": {
    "exportScale": 1,
    "exportEmbedScene": true,     // embed the JSON payload so the file stays editable and picks up the user’s VS Code theme
    "exportFit": true,            // automatically crop whitespace around the drawing
    "exportPadding": 0,           // no extra padding
    "exportWithBackground": false,// leave background transparent
    "exportWithDarkMode": false   // always export in light palette (dark ink)
  },
  "excalidraw.theme": "dark"       // in‑editor, show light ink on dark canvas for dark‑theme users
}
```



![test.](../assets/diagrams/adr-SCRUM-102-test.excalidraw.svg)

### Payload Fix vs. Circumvention

The underlying payload‑insertion bug wasn’t directly patched, instead, we’ve copletely circumvented it by embedding the scene automatically on save.

Why? Without these settings, developers would continually manually export, risking lost payloads and broken editability.

# Warning Workflow:
If you ever encounter an .svg that fails to open in the Excalidraw extension (i.e., the embedded JSON payload is missing), stop! do not commit or push that file.  Once the payload is gone, the diagram’s live editability is irreversibly destroyed.

I must put that on the `docs/guide/`.

[Related Guide](../guide/living-diagram-workflow-SCRUM-102.MD)