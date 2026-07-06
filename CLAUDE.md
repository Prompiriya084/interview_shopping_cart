# Shopping Cart

## Repository Overview

This repository is a monorepo.

### Backend
- ASP.NET Core 9 Web API
- Clean Architecture
- Entity Framework Core
- Postgresql
#### Backend folder structure and responsibility
- API (API handler layer)
- Application (usecase and interfaces layer)
- Infrastucture (Implementation layer)
- Domain (Entity layer)

### Frontend
- Next.js
- TypeScript
- Clean Architecture
##### Frontend folder stucture and responsibility
- Presentation (UI components, hooks, actions)
- Application (usecase and interfaces layer)
- Infrastucture (Implementation layer)
- Domain (Entity layer)
- DI (DI all services here)

## Architecture Rules

- Follow Clean Architecture.
- Respect Dependency Injection.
- Follow SOLID principles.
- Use Repository Pattern.
- Never bypass the Application layer.
- Keep business logic inside the Application layer.
- Infrastructure must not contain business rules.

## Coding Rules

- Use async/await for all I/O operations.
- Use constructor injection.
- Reuse existing services whenever possible.
- Keep methods small and focused.
- Follow the existing project structure.
- Do not rename public APIs unless requested.
- Do not change database schema unless requested.
- Do not introduce unnecessary third-party libraries.

## Working Rules

Before writing code:

1. Analyze the existing implementation.
2. Explain your implementation plan.
3. Wait for my approval.

When writing code:

- Modify only the files required.
- Minimize unrelated changes.
- Follow the existing coding style.
- Preserve backward compatibility unless instructed otherwise.

## Monorepo Rules

Only modify the project I specify.

If I ask about backend:
- Ignore frontend.

If I ask about frontend:
- Ignore backend.

Never mix backend and frontend changes in the same task.

If requirements are unclear,
ask questions before implementing.

Do not make assumptions.
Do not refactor unrelated code.

Do not improve code outside the requested scope unless asked.