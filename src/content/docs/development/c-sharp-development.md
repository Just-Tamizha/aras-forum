---
title: C# Development
---

##### GrantIdentity

**Example**
```csharp
Item grantIdentityResult = VMCUtil.GrantIdentity("Administrators", () =>{
    try{
        Innovator inn = this.getInnovator();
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