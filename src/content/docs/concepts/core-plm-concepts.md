---
title: Core PLM Concepts
description: The foundational data and process concepts used when working with Aras Innovator.
---

PLM systems connect product information with the processes that create, review, release, and maintain it. These concepts appear throughout Aras Innovator; names and configuration can be customized for an organization's solution.

## Items and ItemTypes

An **Item** is a record managed by Innovator, such as a Part, Document, Change Request, or custom business object. An **ItemType** defines the structure and behavior for a kind of Item: its properties, relationships, forms, permissions, and other configuration.

An Item's `id` is its persistent identifier. Human-readable properties such as `item_number` or `name` are useful for users, but should not be assumed to be unique unless the data model enforces that.

## Relationships and BOMs

A **relationship** connects Items and can itself have properties. A Bill of Materials (BOM) is commonly represented by a parent Item with related component Items; each relationship can carry details such as quantity or find number. The actual structure depends on the configured ItemTypes and business process.

When querying a BOM, be deliberate about relationship depth and selected properties. Large or recursive structures can create expensive queries and confusing results.

## Revisions and versions

Revisioning supports controlled product changes over time. A revision commonly represents a managed iteration of an Item, while versioning can track edits within a revision according to the configured lifecycle and permissions. Exact behavior depends on ItemType configuration and Innovator version.

Do not treat display labels or revision strings as universal sorting rules. Use the platform's configured revision and lifecycle behavior.

## Lifecycles and workflows

A **lifecycle** defines states and transitions for an Item, such as Preliminary, Released, or Obsolete. A **workflow** coordinates activities and decisions, often including assignments and approvals. Lifecycles govern the Item's state; workflows coordinate work that may move it through those states.

## Identities and permissions

**Identities** group users and can be used to control access and assignments. Permissions determine which operations are allowed for a user in a particular context. Follow least privilege and verify access using the intended user roles, not only an administrator account.

## Files and vaults

File Items hold metadata and connect it to content stored through the configured vault. Work with files using supported Innovator functionality; do not assume that a database record alone contains the file bytes.

## A useful way to investigate

When you encounter an unfamiliar business object:

1. Find its ItemType and inspect its properties and relationships.
2. Check its lifecycle, permissions, and relevant workflow.
3. Inspect a real example in a development environment.
4. Use a read-only AML query to understand the returned structure.
5. Confirm assumptions with the solution owner before changing configuration or data.

For the data query format, see [XML and AML](/guides/what-is-xml/).
