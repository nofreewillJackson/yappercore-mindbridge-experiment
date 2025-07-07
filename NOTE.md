# Monorepo Migration

This is for showing the issue with the monorepo style, issue replicated on this branch:

`index.tsx` relies on `app/index.tsx` being present, but having the `app/` moved into
the root `frontend/` as shown below:

```bash
frontend/
app
├── _layout.tsx
├── components
│   └── button.tsx
├── index.tsx
└── screens
    ├── documents.tsx
    ├── home.tsx
    ├── login.tsx
    ├── register.tsx
    ├── settings.tsx
    ├── transcription.tsx
    └── welcome.tsx

3 directories, 10 files

```

will cause issues, Expo-RN expects

```bash
app
└── index.tsx
```

REBASE THIS BRANCH ONTO YOUR WORKING BRANCH

**The Goal:** Figure out how to accomplish the monorepo organization with
this issue handled

## REMOVE THIS FOR THE PR TO BE APPROVED

APPROVE PR WITH MERGE **NOT MERGE AND SQUASH**, HISTORY PERSERVATION IS IMPORTANT FOR THIS PR
