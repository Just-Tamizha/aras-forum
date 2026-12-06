---
title: Client-Side Development
description: Build responsive form and interface behavior with Aras Innovator client-side methods.
---

Client-side JavaScript runs in the user's browser and is best suited to user-interface behavior: responding to events, improving data entry, and guiding a user through a task. Client APIs and event behavior can differ between Innovator releases and clients, so verify examples against the version you support.

## Common uses

- React to form events such as load, field change, or a button click.
- Provide immediate feedback or calculate a display value from current form data.
- Show or hide UI elements based on the current interaction.
- Call supported Innovator APIs when a client interaction needs data from the server.

## Example: field-change calculation

The following illustrates the logic for an `OnChange` event on a quantity or price field. Replace the property names with those in your ItemType, and confirm the event context and supported APIs in your Innovator client version.

```javascript
var item = getItem();
var quantity = parseFloat(item.getProperty("quantity", "0"));
var price = parseFloat(item.getProperty("price", "0"));

if (isNaN(quantity) || isNaN(price)) {
  return;
}

item.setProperty("extended_cost", (quantity * price).toFixed(2));
```

This is a user-interface convenience, not an authoritative business rule. Validate values again on the server before persisting important calculations.

## Good practices

- Keep methods small and tied to a clear UI event.
- Check that the event has the Item or form context you expect.
- Avoid synchronous requests and repeated server calls from frequent events.
- Do not put credentials, secrets, or authorization decisions in browser code.
- Use supported client APIs for dialogs, data access, and form operations; avoid depending on undocumented DOM structure.
- Test new, existing, read-only, and error states, as well as the intended user permissions.

For server-enforced rules, use [server-side development](/development/server-side-development/). For the underlying request format, read [XML and AML](/guides/what-is-xml/).
