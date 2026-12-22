---
title: JavaScript Development
---

##### Basic Javascript method

**Example**

```javascript
const inn = new Innovator();
try
{
    // Write your Code
}
catch (Exception e)
{
    return inn.newError("Method: MethodName\nError: " + e.Message);
}
finally
{
    // optional
}
// Write your Code
return this;
```
Multiselect and deselect, Shortcut in grid

```js
const innerGrid = gridApplet._grid;
  if (innerGrid && !innerGrid.hrdeeLockUnlockSelectBound) {
    innerGrid.hrdeeLockUnlockSelectBound = true;
    innerGrid.on("selectRow", function () {
      setTimeout(function () {
        if (window.layout && window.layout.observer) {
          window.layout.observer.notify("UpdateTearOffWindowState");
        }
      }, 0);
    });
  }
```