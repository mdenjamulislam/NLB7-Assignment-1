# Why `any` is a Problem and `unknown` is Your Friend
  

## Introduction

When I started learning TypeScript, I used `any` everywhere. It was easy. But my mentor told me: "Stop using `any`. It breaks type safety." Then I learned about `unknown` and type narrowing. Let me explain what I learned.


## The Problem with `any`

    ```typescript
    let data: any = "hello";
    data = 42; // No error
    data = true; // No error 
    data.toUpperCase(); // No error at compile time!
    console.log(data.toUpperCase()); // Runtime error!
    ```

  `any` is called a **type safety hole** (type safety case). Why? Because TypeScript gives up checking your code.

## Safer Choice: unknown
`unknown` is different. It also accepts any value, but **cannot use it until check what it is**.

    ```typescript
    let data: unknown = "hello";
    data = 42;        // OK
    data = true;      // OK
    // This will cause a TypeScript ERROR:
    console.log(data.toUpperCase()); 
    // Error: Object is of type 'unknown'
    // must check first
    if (typeof data === "string") {
	    console.log(data.toUpperCase()); // Works well
    }
    ```

## What is Type Narrowing?
**Type narrowing** is how TypeScript understands what type data is after check it.

    ```typescript
    function processUser(input: unknown) {
    // Before checking: input is 'unknown'
    
    if (typeof input === "string") {
        // Now TypeScript knows: input is 'string'
        console.log(input.toUpperCase());
    } 
    else if (typeof input === "number") {
        // Now TypeScript knows: input is 'number'
        console.log(input.toFixed(2));
    }
    else {
        console.log("Unknown type");
    }}
    ```


## Conclusion
Never use `any`. Use `unknown` + type narrowing instead. Code will be safer, and TypeScript will protect from runtime errors.