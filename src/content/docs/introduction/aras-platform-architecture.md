---
title: Aras Innovator Architecture
description: A high-level view of the browser, application, database, and vault in an Aras Innovator deployment.
---
Aras Innovator is a web-based PLM platform. A typical deployment separates the user interface and business logic from persistent item data and file storage. Exact components and deployment options vary by release and by how an organization operates its environment.

## The main pieces

1. **Client** — A user works in an Innovator client in a web browser. The client presents forms, grids, dialogs, and navigation, and can run client-side JavaScript for user-interface behavior.
2. **Web and application services** — The browser communicates with the Innovator application through the configured web endpoint. The application processes requests, applies business rules, checks access, and reads or changes data.
3. **Database** — Item metadata, relationships, configuration, and other application data are persisted in the configured database.
4. **Vault** — File content is managed by vault services and storage. A file's metadata and its binary content are related but are not the same thing.
5. **External systems** — Integrations may exchange information through supported APIs or other approved mechanisms, subject to the deployment's authentication and network policies.


The diagram is conceptual. Do not treat it as a deployment recipe or assume that every installation uses the same server topology.

## Where code runs

**Client-side JavaScript** runs in the user's browser. It is useful for responsive interface behavior, such as reacting to a field change or guiding a user through a form. It is not a security boundary: users and integrations may reach the server through other paths.

**Server-side Methods** run in the Innovator application context. They are appropriate for business rules that must be enforced consistently, data operations, and work that should not depend on a particular browser session's UI state.

**AML** is an XML-based representation used to describe many Innovator item operations. It can be used by supported client, server, and integration APIs; it is not itself a separate execution tier.

## Practical implications

- Enforce authorization and critical business rules on the server.
- Keep user-interface logic focused on user experience; never rely on it alone to protect data.
- Use supported APIs rather than connecting directly to the database or manipulating vault storage.
- Consider request size, selected properties, and relationship depth when designing data operations.
- Coordinate changes to configuration, methods, and integrations through your team's deployment process.

Next, review [core PLM concepts](/concepts/core-plm-concepts/) or the [client-side](/development/client-side-development/) and [server-side](/development/server-side-development/) guides.
