---
title: Aras Innovator Tips and Tricks
description: Practical habits for troubleshooting, querying, and customizing Aras Innovator.
---

## Start with the data model

- Confirm the exact ItemType, property names, and relationship names before writing code.
- Inspect an existing record and its lifecycle before changing configuration.
- Distinguish an Item's `id` from its user-facing number or name.

## Make AML easier to maintain

- Start with a read-only `get` query and a small `select` list.
- Add one condition or relationship at a time and inspect the result after each change.
- Check for both an error result and an empty result; they mean different things.
- Use AML-building APIs where available instead of assembling XML with string concatenation.
- Use the [XML and AML guide](/guides/what-is-xml/) to review syntax and examples.

## Choose the right execution side

- Use client code for interaction and immediate feedback.
- Use server-side logic for rules that must be consistently enforced.
- Do not consider client-side checks to be authorization or data protection.
- Prefer built-in configuration (such as lifecycles and workflows) when it expresses the requirement clearly.

## Debug methodically

1. Reproduce the issue with a known Item and user in a development environment.
2. Identify whether the issue is in client behavior, server logic, permissions, configuration, or data.
3. Inspect the request and result, including error details, without logging secrets or unnecessary personal data.
4. Reduce the case to the smallest query or method that demonstrates the issue.
5. Retest using the real target role and a clean session.

## Protect your environment

- Back up and use change control before modifying configuration or data.
- Test performance with realistic data volumes; avoid broad queries and repeated calls in event handlers.
- Never experiment with destructive operations against production data.
- Check behavior against the Innovator version and client used by your deployment.
