# Code Style & Architecture Rubric

This repo enforces a strict, beginner-friendly, self-documenting style. The goal is predictability and clarity over cleverness.

## Layers & Boundaries

- **Composition root (`src/composition/`)** owns all wiring:
  - Creates clients (Supabase, OpenAI).
  - Builds adapters and use cases.
  - Exposes configured middlewares/routers to `app.ts`.
  - Defines CORS policy.
- **Features** live under `src/features/<feature>/`
  - `entities/` – pure, framework-free types.
  - `ports/` – *interfaces only*; single-responsibility. No optional members.
  - `usecases/` – **factories** returning **objects** with a **verb** method (e.g., `transcribeUseCase.transcribe()`).
  - `adapters/` – inbound (HTTP) and outbound (infra) adapters that implement ports.
- **Env**: `src/env.ts` is the *only* place `process.env` is read. Everything else imports typed constants from here.

## Factories

- Factory files are named `make*.ts`.
- Factory exports:
  - **Must** be named `makeXxx`.
  - **Must** return an **object** with a **verb** method (`execute` is allowed, but we prefer domain verbs like `transcribe`).

## Ports

- Split by responsibility:
  - Readers (e.g., `AudioBlobReaderPort`) vs Writers (e.g., `AudioBlobWriterPort`).
- **No optional methods** in port interfaces. Create separate ports.

## Controllers & DTOs

- Controllers depend on **use case objects** (`{ transcribe(...) }`), not bare functions.
- Each HTTP route exports explicit DTO types:
  - `*RequestDTO` – input shape.
  - `*ResponseDTO` – output shape.
- Validate inputs with Zod; parse to DTOs; respond with DTOs.

## Comments & Naming

- Comments: short docblocks + “why” comments only (no fix-history, no editorial tone).
- Naming:
  - Usecase verb method: meaningful domain verb (e.g., `transcribe`).
  - Entities/Types/Interfaces use PascalCase; values and functions use camelCase.
- No default exports. Named exports only.

```ts
/**
 * Summary — 1 line.
 *
 * Layer: <composition | use case | adapter | controller | entity | port | app>
 * Responsibilities:
 * - ...
 *
 * Inputs:
 * - ...
 * Outputs:
 * - ...
 * Throws:
 * - ...
 * Notes:
 * - (Only when something non-obvious needs explaining)
 */

```

## Error Handling

- Translate infra errors into domain-meaningful messages at adapters/use cases.
- Log with `console.error` only where useful; avoid noisy logs in hot paths.

## Imports

- No `@supabase/supabase-js` imports outside **composition** or **auth**.
- No `process.env` outside `env.ts`.

## Tooling

- ESLint errors block commits (pre-commit hook).
- `--max-warnings=0` in CI and local scripts.
- Prettier handles formatting; ESLint handles correctness.
