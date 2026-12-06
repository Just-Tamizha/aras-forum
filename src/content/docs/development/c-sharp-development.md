---
title: C# Development
---

##### GrantIdentity

**Example**
```csharp
Innovator inn = this.getInnovator();
Item grantIdentityResult = VMCUtil.GrantIdentity("Administrators", () =>{
    try{
        // Write your Code
    }
    catch(Exception e){
        return inn.newError("Method: MethodName\nError: " + e.Message);
    }
    finally{
        // optional
    }
    // Write your Code
    return this;
});
return grantIdentityResult;
```
Tamizha 

```mermaid
flowchart TD
    A[Astro Build] --> B[Render Diagram]
```
