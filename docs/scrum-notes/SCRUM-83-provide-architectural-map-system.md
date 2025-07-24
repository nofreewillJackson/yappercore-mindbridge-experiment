# Standardized workflow for diagrams


## 🗓️ [2025-07-23] SCRUM-83

Proof of concept:

keep all `.svg` files together in `docs/assets/diagrams/` and only put the Markdown in your `docs/architecture/` folder. For example:

```
docs/
├── assets/
│   └── diagrams/
└── architecture/
    ├── backend.md
    ├── frontend.md
    ├── deployment.md
    └── cloud-infrastructure.md
```

And in each `.md`, you’d embed like:

```md
# Backend Architecture

We separate our API, domain logic, and persistence layers…

![Backend Diagram](../assets/diagrams/backend.svg)

```
