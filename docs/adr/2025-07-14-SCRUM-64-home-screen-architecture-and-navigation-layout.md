# Home Screen Architecture & Navigation Layout

**Related Ticket:** SCRUM-64  
**Date:** 2025-07-11  
**Status:** Accepted

## Context

As part of SCRUM-64, we needed to implement a basic home screen based on early low-fidelity wireframes. The home screen is essential because it houses the primary functions of the app — live transcription and audio upload. We also needed to make decisions about layout and navigation patterns for both mobile and web platforms.

Designing the home screen required deeper research into UI best practices. We discovered that rushing this screen often leads to technical debt, given its complexity and the number of potential features it might support.

## Decision

- Created a navigation structure that supports both mobile (horizontal `Tabs`) and web (vertical `Sidebar`).
- Mounted a sub-root `_layout.tsx` under `screens/` to encapsulate the `<Navibar />` component.
- The home screen was implemented with state-specific rendering (`screenState`) to support both live transcription (default) and upload-audio modes.
- The `Navibar` component dynamically renders platform-specific navigation (horizontal for mobile, vertical for web).
- Need to create subtasks for modifying the home screen with functional components (SCRUM-46)

## Consequences

- Consistent navigation UX across platforms.
- Architecture allows easy expansion of home screen states.
- Sub-root `_layout.tsx` provides clear separation of layout logic.
- Future work includes refining editor UI and making taskbar visibility configurable (see SCRUM-46).
- Requires careful handling of conditional rendering to prevent visual bugs across platforms.