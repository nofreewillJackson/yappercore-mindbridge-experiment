# Contributing to NoteNino

## Branch Naming

Use SCRUM-based naming:

- `SCRUM-<ticket-number>-<short-description>`
- `SCRUM-23-fix-button`
- `SCRUM-10-add-auth-flow`

## Commits

Use imperative mood:

**Good examples:**

- `Add login validation`
- `Fix SafeAreaView whitespace issue`

**Bad examples:**

- `Added login validation`
- `Fixing SafeAreaView whitespace issue`

Each commit must have a SCRUM-# attached to it:

- `SCRUM-3 Add Workflow Lint`
- `SCRUM-16 Fix SafeAreaView whitespace issue`

Avoid repeated commit messages like "Update", "Fix again", etc.

## Code Style

<<<<<<< HEAD
- Base branch: `develop`
- Only branches associated with a SCRUM will be considered for a PR
- The code must compile (`npx expo prebuild`) and run on all platforms (`npx expo start -c`, `web`,`ios`,`android`)

Make sure to run prettier formatter before each commit:
=======
Prettier for formatting and ESLint for linting. Before committing, run:
>>>>>>> develop

```bash
yarn format --check
yarn format --fix # if any issues are found
```

## Pull Request Checklist

- [ ] Base branch is not `main`
- [ ] Code compiles and runs on all platforms (`web`, `ios`, `android`)
- [ ] `yarn format` has been run
- [ ] PR is based on a SCRUM ticket
- [ ] Code is formatted in accordance to ESLint
- [ ] Imperative mood is used for commits

## Bug Reporting

Include:

- Steps to reproduce
- Expected vs actual behavior
- Screenshots/logs if applicable
