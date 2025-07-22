## The Official Diagram Workflow

This guide outlines the standard process for creating, managing, and reviewing architectural diagrams in this repository. Following this process ensures our documentation is consistent, maintainable, and version-controlled.

For full context, please see the official ADR: [SCRUM-102 ADR](../adr/2025-07-21-SCRUM-102-workflow-for-version-controlled-diagrams.md)

### 1\. One-Time Setup (Prerequisites)

**A. Project-Specific VS Code Settings:**
This repository includes a `.vscode/settings.json` file.

  * **What it does:** This file automatically configures your VS Code editor with the correct settings needed for our diagramming workflow. It ensures that whenever anyone on the team **saves** a diagram (`Ctrl+S` / `Cmd+S`), it will be exported correctly.
  * **What you need to do:** Nothing. VS Code applies these settings automatically when you open this project. But you should verify it.

You can verify the contents of `.vscode/settings.json` are as follows:

```jsonc
{
  "excalidraw.image": {
    "exportScale": 1,
    "exportEmbedScene": true,    // REQUIRED: Embeds the editable data in the SVG.
    "exportFit": true,           // Automatically crops whitespace around the drawing.
    "exportPadding": 0,
    "exportWithBackground": false,// Ensures a transparent background.
    "exportWithDarkMode": false
  },
  "excalidraw.theme": "dark"
}
```

**B. Install VS Code Extension:**
Install the **Excalidraw** extension from the VS Code Marketplace.

**Caveat**: If you choose not to use the VS Code extension and instead use the web app or another method, it is your responsibility to ensure the exported .excalidraw.svg file is saved correctly with the payload, and scene, embedded. Failure to do so can result in permanently breaking the diagram's editability for the rest of the team.(Reverted with version control obviously, but your hard work on the diagram is reversed)

The reasoning is uncomplicated: If you don't follow the workflow, you are free to manually upload it as long as you export it in a way that preserves the properties. (Export with scene, etc.)

>More information about this at the bottom of this page.

-----

### 2\. How to Create a New Diagram

We have a script to automate file creation and naming.

1.  Open your terminal and run the helper script:
    ```bash
    npm run new:diagram
    ```
2.  **Select the ADR:** Choose the relevant ADR from the interactive list.
3.  **Name the Diagram:** Enter a short, descriptive name for your diagram (e.g., `proposed-workflow`).

The script will automatically create a new, blank `.excalidraw.svg` file in the `docs/assets/diagrams/` folder with the correct name.

-----

![pilot diagram](../assets/diagrams/adr-SCRUM-102-test.excalidraw.svg)

### 3\. How to Edit a Diagram

1.  Find the `.excalidraw.svg` file you want to edit in the VS Code file explorer.
2.  Open it directly in VS Code. It will open as an editable canvas.
3.  Make your changes and **save the file normally (`Ctrl+S` / `Cmd+S`)**. The project settings will handle the correct export automatically.

-----

### 4\. How to Embed a Diagram

To embed your diagram into an ADR or another Markdown file, use the standard image syntax with a relative path:

```markdown
![A description of the diagram.](../assets/diagrams/adr-SCRUM-102-proposed-workflow.excalidraw.svg)
```

-----

### 5\. How to Review a Diagram in a Pull Request

The review process focuses on the **visual change**, not the code.

1.  In the PR's "Files changed" tab, find the `.excalidraw.svg` file.
2.  **Do not review the raw code diff.** It is auto-generated XML and will be noisy.
3.  Use the **"Rich Diff"** button on GitHub to see the "before" and "after" images. This visual comparison is the ground truth for the review.

-----

### ⚠️ CRITICAL WARNING: Do Not Use Manual "Export"

The success of this workflow depends entirely on the settings in our `.vscode/settings.json` file, which are applied when you **save (`Ctrl+S`)**.

**DO NOT use the manual "Export" dialog** within the Excalidraw editor. Manually exporting can use different settings and will risk creating a file without the embedded editable data (the "payload").

If the editable payload is lost, the diagram is irreversibly broken and can no longer be edited. If you ever find that an `.svg` file opens as a plain image instead of the Excalidraw editor, **do not commit it.** Revert the change and re-create the diagram by saving it correctly.

# Litmus Test for Proper Export
[Using this test diagram](../assets/diagrams/adr-SCRUM-102-test.excalidraw.svg)
Whatever export methods you use to edit this, you should be able to edit it again after saving.

1.  Make a small change and save it (`Ctrl+S` / `Cmd+S`).
2.  Close and reopen the file.

If it opens as an editable canvas, your setup is correct. If it opens as a static image, the editable data was lost and your settings need to be fixed.