
# 🛠️ Backend Slice Scaffolding & Type Dependency Hygiene

[Relevant ADR](../adr/2025-07-19-SCRUM-98-hexagonal-backend-with-feature-slicing.md)

## 🗓️ \[2025-10-20] SCRUM-98-Hexagonal-Backend

>Please read Jackson's personal notes on the bottom.


## 🎯 Objectives

* Scaffold the backend folder using a vertical-slice, hexagonal architecture
* Establish `transcription/` feature layout with necessary subfolders
* Initialize global folders: `adapters/`, `common/`, and `composition/`
* Install base dependencies for Express + type-safe backend (TypeScript, Zod, etc.)
* Verify whether runtime packages require separate `@types` before adding
* Futureproof CORS support even if currently not needed for React Native
* A functional wiring.

## 🧠 Problem / Context

* Laying the groundwork for a structured backend that supports feature modularity and clean separation of concerns
* Migrating knowledge from a previous backend architecture I'm already familiar with
* Avoiding unnecessary `@types/*` installations, as some libraries have moved to TypeScript internally
* Ensuring DX isn’t slowed by redundant or broken type declarations

## 🛠️ Actions & Decisions

* ✅ Created `backend/src/features/transcription/` with subfolders:

  * `controllers/`
  * `entities/`
  * `ports/`
  * `routes/`
  * `tests/`
  * `usecases/`
* ✅ Created top-level backend folders:

  * `adapters/`
  * `common/`
  * `composition/`
* ✅ Ran:

  ```bash
  yarn add express zod cors
  ```

  * 📝 Verified `cors` types with:

    ```bash
    yarn info cors | grep types
    ```

    * Confirmed types are bundled or available before running `yarn add @types/cors`
* ✅ Chose to install `cors` even though React Native doesn’t require it, for future-proofing when adding web frontend or external consumers
* ✅ Installed dev tooling:

  ```bash
  yarn add -D tsx tsup typescript vitest
  ```

## ✅ Learnings & Next Steps

### Learnings

* Some legacy assumptions about needing `@types/*` don’t hold anymore  always inspect with `yarn info` first of risk conflicts with type defs(lol)
* Express ecosystem still works fine with Zod and modern TypeScript runtime tooling like `tsx` and `tsup`
* Folder setup mirrors mental model from my past work, aiding faster onboarding and reuse

### Next Steps

- [ ]  Integrate testing workflow.
- [ ] Further documentation("spoon feed" orientation to new devs/out of touch devs)
- [ ] Various patches that are outside the scope of the acceptance criteria given below.

---


# Jackson's Note

>Purpose: Paralysis context, resolution, and litmus test for PR acceptance AKA a "working backend".

#### Paralysis context

Being a not-expert at team-driven development, I struggled greatly at understanding what it means to "unstuck" the team due to the backend. I had attempted to unstuck the team by telling them to create calls off of a, just an example, 
>`proposed` endpoint e.g. `POST /transcribe`, expecting `formData` with field `audio`, etc. 
>It returns a JSON like {json placeholder}
>>"I'll make sure the real backend matches that.
>>>Just build against that assumption and use mock data/stubbed calls to simulate it locally.


That was my idea of parallel development. The only issue, and I think is what the source of confusion was, is what if the backend ends up behaving different than what was stubbed, but this just means that the team STILL can develop independently, it's just that if it's based off a false, fantasy simulation, it means more work for the backend to bride the gap between fantasy and reality.

I don't think mocks have to be correct, just clearly communicated which I had tried to do.

##### The kicker:
But I'm very new at this, so this ended up becoming a monolithic task of `unstucking the team`, which meant I had to completely evaluate the codebase, our vision, architectural decisions, and making sure I did not disrupt any DX&devops workflow so I had to learn about it as well. 
- Finishing the architecture
 - Ensuring no DevOps disruption
- Making the backend perfect and futureproof(aspiration)
 - Aligning every detail of frontend/backend integration
#### Resolution:

As I traced through my monolithic blockage of epic proportions I realized it wasn't that crazy once it's reduced down to the minimal question of:
>"What constitutes an acceptance criteria of `Team is no longer blocked`?"

Further reduced to:
>"What constitutes `backend that exists`? (a vague criteria for a vague blockage reason)"

It doesn't mean all endpoints are done,
nor does it mean the DB is seeded,
nor does it mean full test coverage, or a flawless end to end flow, or even proper integration.

It simply means, and I'll describe it below as the **litmus test for PR acceptance**:

#### Litmus test for PR acceptance:
- [] Builds cleanly 
- [] The server boots successfully without crashing.
- [] The API endpoints must be reachable
- [] **You give backend EXACTLY WHAT IT EXPECTS and it PRODUCES THE CORRECT RESULT(meaning a disagreement on contract expectation is not relevant in this PR)**
- [] (Personal opinion) Must handle errors gracefully


Therefore, a response to a vague problem of "unblock the team", is just to provide a stable black box that other teammates rely on. They send audio file, send them back a transcript. This PR will cover the accomplishment of the `wiring` without mocking anything.

Based on the above criteria, I feel comfortable making a PR.


