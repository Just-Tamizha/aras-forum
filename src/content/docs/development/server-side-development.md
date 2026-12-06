---
title: Server-Side Development
description: Learn when to use server-side Methods and how to work with Innovator Items and AML.
---

Server-side Methods execute in the Innovator application context. They are a better fit than browser-only code for rules that must apply to every caller, including UI actions and integrations. Use the language and method configuration supported by your Innovator release.

## Example: read a Part

This C# Method illustrates creating and applying a read-only Item query. `Part` and its properties must exist in the target environment.

```csharp
Innovator inn = this.getInnovator();

Item part = inn.newItem("Part", "get");
part.setProperty("item_number", "P-100");
part.setAttribute("select", "id,item_number,name");

Item result = part.apply();
if (result.isError())
{
    return inn.newError(result.getErrorString());
}

return result;
```

The returned Item can represent a result set or an error. Check the result before relying on its properties. When processing multiple returned Items, use the Item API and handle an empty result explicitly.

## Responsibilities of a server method

- Validate inputs and enforce business rules where every caller will encounter them.
- Use the Innovator APIs for data access rather than bypassing platform behavior.
- Return clear errors through the expected method result mechanism.
- Request only required properties and avoid unnecessary repeated queries.
- Respect the current user's access model; use elevated identity only when the operation explicitly requires it and is approved.
- Keep long-running work out of synchronous request paths when the platform provides an appropriate background mechanism.

## Testing and deployment

Develop and test in a non-production environment. Exercise valid, invalid, missing, and unauthorized inputs. Package and promote method changes using your team's supported configuration-management process, and verify behavior after deployment.

For existing code examples in this knowledge base, see [C# development](/development/c-sharp-development/) and [JavaScript development](/development/javascript-development/). See [AML and XML](/guides/what-is-xml/) for the request format used by many data operations.
