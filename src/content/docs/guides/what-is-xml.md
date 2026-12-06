---
title: XML and AML
description: Understand XML syntax and how Aras Markup Language represents Innovator requests and results.
sidebar:
  order: 0
---

## XML in a nutshell

XML (Extensible Markup Language) represents structured data with nested elements and attributes. An XML document must have one root element, properly nested tags, quoted attribute values, and escaped special characters such as `&amp;` and `&lt;`.

```xml
<product code="P-100">
  <name>Drive assembly</name>
  <active>true</active>
</product>
```

Elements contain values or other elements; attributes provide metadata about an element. XML is case-sensitive, so `<Item>` and `<item>` are different names.

## AML in Aras Innovator

Aras Markup Language (AML) is an XML-based format for describing Innovator Items and actions. The following example requests selected properties for Part Items:

```xml
<Item type="Part" action="get" select="id,item_number,name">
  <item_number condition="like">P-10%</item_number>
</Item>
```

The `type` identifies an ItemType, `action` describes the operation, and `select` limits the returned properties. AML supports more than simple queries; the allowed actions and relationship patterns depend on the operation and Innovator version.

### A simple create request

This AML describes a new Part. Use it only in a development or test environment unless you have explicitly approved a production change.

```xml
<Item type="Part" action="add">
  <item_number>P-100</item_number>
  <name>Drive assembly</name>
</Item>
```

An API or server-side method submits the AML and receives an AML result. Check that result for an error before using returned data; a syntactically valid request can still fail because of permissions, required properties, validation, or business rules.

## XML and AML tips

- Keep XML well-formed: close every element and escape reserved characters in text and attributes.
- Request only the properties you need with `select`; this makes intent clear and can reduce unnecessary data transfer.
- Treat user-provided values as data. Use the platform's AML-building APIs where available instead of concatenating untrusted text into an AML string.
- Use the exact ItemType and property names configured in your environment; custom schemas differ between installations.
- Validate the result and surface useful errors rather than assuming every `apply` succeeds.

Continue with [core PLM concepts](/concepts/core-plm-concepts/) and [server-side development](/development/server-side-development/) to see where AML fits in an application.
