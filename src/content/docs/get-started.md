---
title: Get Started with Aras Innovator
description: A practical learning path for Aras Innovator and PLM beginners.
---

Welcome! This learning path introduces Product Lifecycle Management (PLM) and the main building blocks you will work with in Aras Innovator. You can read the topics in order or jump to the area that matches your role.

## Learning path

1. **Understand the platform** — Read [Aras Innovator architecture](/introduction/aras-platform-architecture/) to see how the browser, application server, database, and file vault work together.
2. **Learn the data model** — Explore [core PLM concepts](/concepts/core-plm-concepts/), including Items, relationships, revisions, lifecycles, and permissions.
3. **Read and write data** — Learn how [XML and AML](/guides/what-is-xml/) represent requests and results.
4. **Choose where logic belongs** — Compare [client-side development](/development/client-side-development/) with [server-side development](/development/server-side-development/).
5. **Practice good habits** — Use the [tips and tricks](/guides/tips-and-tricks/) checklist while building and troubleshooting.

## Which side should I use?

| Need | Usually a good fit |
| --- | --- |
| React to a user's action or provide immediate form feedback | Client-side JavaScript |
| Enforce a business rule for every caller | Server-side Method or other server-side configuration |
| Read, create, or update Innovator data | AML through an appropriate client, server, or integration API |
| Configure approval and release behavior | Lifecycle maps and workflows |

This is a starting point, not a substitute for checking your Innovator release's documentation and your organization's architecture standards. Prefer configuration and supported platform features over custom code when they meet the requirement.

## Suggested practice

In a development environment, inspect a familiar ItemType, identify its properties and relationships, and trace one record through its lifecycle. Then write a read-only AML query for that ItemType and compare the result with what you see in the client.

> Always experiment in a non-production environment, and verify behavior against the specific Innovator version and client your team runs.