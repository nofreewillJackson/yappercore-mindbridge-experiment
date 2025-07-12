


# 🗓️ 2025-07-11  SCRUM-95-Monorepo-CI-Upgrade

## 🎯 Objectives
* Convert repo into a **proper Yarn v1 workspaces monorepo** (`frontend`, later `backend`).
* Replace mixed `npm`/`yarn` CI with **Yarn-only Super-Linter workflow**.
* Expose root-level scripts (`lint`, `type-check`, `format:check`, `audit`) that fan out to every workspace.
* Enable **workspace‐scoped Expo commands** (`yarn workspace <name> prebuild | start -c`).
* Document the workflow in **`docs/guides/how-we-use-docs.md`** and add steps there

---

## 🧠 Problem / Context
* Old setup: a standalone `frontend` project; CI still used `npm run …`, and devs sometimes ran `yarn install` **inside** `frontend/`, creating duplicate lockfiles.
* After adding `"workspaces": ["frontend", "backend(not yet)"]`, Yarn couldn’t find any workspaces (invalid path, wrong name).
* Commands like `yarn workspace frontend prebuild` failed with  
  `error Unknown workspace` ➜ revealed mismatch between **workspace *name*** and **folder path**.

### Jackson’s POV on SCRUM-95

> SCRUM-95 is about establishing our monorepo baseline of both frontend and backend but the frontend migration is by far the most disruptive change.  
>  
> **Why merge _now_ and add `backend/` right after:**  
> 1. **Core goal = working baseline.** Moving all existing code into `frontend/` rewrites history and risks conflicts. Once that lands cleanly on `develop`, we know “everything works exactly as before.”  
> 2. **Backend scaffolding is trivial.** Initialising `backend/` with placeholder files is a small append; holding up the PR for it only delays the big win.  
> 3. **Avoid stale branches.** Earlier half-done branches carried outdated architectural work. By pulling fresh `develop` and moving ahead, we skip the confusion of stale commits.  
> 4. **Unblock the team faster.** Land the disruptive change first so everyone can build on the new structure. Backend work follows immediately, on a known-good base.  
> 5. **Clear separation of concerns.** Any later issues will clearly belong to either the migration (already validated) or the new backend code.  
>  
> **TL;DR:**  
> *Land the disruptive `frontend/` migration now, then drop in `backend/` right after. So no block and history headaches.


---

## 🛠️ Actions & Decisions
* **Root `package.json`**  
  * `"workspaces": ["frontend"]` (backend will be added later)  
  * Aggregate scripts: `lint`, `type-check`, `format:check`, `audit`
* **Workspace identity**  
  * Folder is still `frontend/`  
  * CLI identity renamed to `"notenino-frontend"`
* **`frontend/package.json`**  
  * Added `"prebuild": "expo prebuild"` so it can be run from root on top of other root-script quality of life increases.
* **CI (`superlinter.yml`)**  
  * Yarn everywhere (`yarn lint`, etc.) + `--frozen-lockfile`
* **Troubleshooting docs** (how-we-use-docs.md)  


---

## ✅ Learnings & Next Steps
### Learnings
* Yarn v1 workspaces = folder path → `${package.json.name}` for CLI commands.
* Text-only repo docs keep code & decision history in one place.
* Prettier on generated JSON is noisy? need ignore policy or commit formatted assets?

<details>
<summary>🧪 Notes / Observations</summary>

`yarn.lock` should NOT be in .gitignore.  
`package.json` = wish-list · `yarn.lock` = receipt. Keep both.

</details>

<details>
<summary>📦 Why this was considered but scrapped</summary>

```

my-monorepo/
├── apps/
│   └── frontend/
└── packages/
└── shared/

````

DRY was misapplied; sharing for its own sake ≠ better DX.

</details>

### Next Steps
* [ ] Add placeholder scripts in the future `backend/` workspace.  
* [ ] Finish `backend/` scaffolding branch.

---

## 📚 Documentation Workflow (ADR-95)

We committed ADR-95 *“Adopt in-repo documentation workflow”* to lock this decision.  
Key takeaways:

| Why in-repo docs?   | Benefit                                               |
| ------------------- | ----------------------------------------------------- |
| Versioned with code | No drift—docs travel with each commit                 |
| Code-reviewed       | Decisions are reviewed like code                      |
| Grep-discoverable   | One IDE search shows code **and** rationale           |
| Branch-accurate     | Checking out a tag rewinds docs to that exact release |

---


Docs, code, and history now stay in lock-step.
