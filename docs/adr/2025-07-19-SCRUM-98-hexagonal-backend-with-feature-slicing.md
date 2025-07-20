# Hexagonal backend with feature slicing

**Related Ticket:** [SCRUM-98](../scrum-notes/SCRUM-98-backend-slice-scaffolding-components.md)  
**Date:** 2025-07-19  
**Status:** Proposed >>PR REVIEWER MUST CHANGE THE STATUS

> **Authorship Notice**  
> LLM used **only** for formatting/grammar.  
> **Human‑verified & 100 % proof‑read.**

## Context

We are building a new backend service whose initial responsibility is to provide audio transcription. As the foundation for a new feature, it is critical that the architecture supports future growth, is easy to maintain, and can be thoroughly tested. A simple, monolithic approach where web server logic, business rules, and external API calls are mixed together would be fast to implement initially but would quickly lead to technical debt, making the system difficult to change and test.

The key challenges we need to address are:

1. **Dependency on External Services:** The core feature relies on a third-party transcription service (currently OpenAI). This service could change in the future due to cost, performance, or business reasons. Our architecture should not be tightly coupled to one specific provider.
    
2. **Testability:** We need the ability to write fast, reliable, automated tests for our core business logic without making actual, slow, and costly network calls to external APIs.
    
3. **Scalability & Maintainability:** As new features are added, the codebase must remain organized and easy for developers to navigate. We need a clear separation of concerns to prevent the system from becoming a "big ball of mud."
    

## Decision & overview

To be written.

## Consequences

### Positive

- **High Testability:** The core business logic can be tested in complete isolation by providing "mock" adapters, leading to fast and reliable unit tests.
    
- **Flexibility:** The choice of web framework, database, or external APIs can be changed by simply creating a new adapter and updating the composition root. This decouples our business logic from specific technologies.
    
- **Clear Separation of Concerns:** The structure provides a clear roadmap for developers, making the codebase easier to understand, maintain, and extend.
    
- **Enables Parallel Work:** The "Ports" act as a formal contract. Once defined, the team building the core logic and the team building the infrastructure adapters can work independently.
    

### Negative / Trade-offs

- **Increased Boilerplate:** This pattern requires more files and directories to implement a simple feature compared to a more direct, coupled approach. This can feel like overkill for very simple services.
    
- **Learning Curve:** Developers unfamiliar with dependency injection and architectural patterns may require some initial ramp-up time to understand the flow of control.
    

