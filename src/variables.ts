const testName: string = "login works";
const baseUrl: string = "https://example.com";
const retryLimit: number = 2;
let retryCount: number = 0;
const isAuthenticated: boolean = false;

// let means that the variable can be reassigned later in the code. In this case, `retryCount` is declared with `let`, which allows its value to be updated as the program runs, such as incrementing it when a retry occurs.
// var is function-scoped and can be redeclared and updated, while const is block-scoped and cannot be reassigned after its initial declaration.
// const is used for variables that should not be reassigned, ensuring that their values remain constant throughout the program.
// : means that the variable is explicitly typed, which helps with type safety and code clarity.
// number, string, and boolean are primitive types in TypeScript that represent numeric values, text, and true/false values respectively.

console.log(`Test Name: ${testName}`);
console.log(`Base URL: ${baseUrl}`);
console.log(`Retry Limit: ${retryLimit}`);
console.log(`Retry Count: ${retryCount}`);
console.log(`Is Authenticated: ${isAuthenticated}`);

// console.log is used to print the values of the variables to the console, which is helpful for debugging and verifying that the variables hold the expected values.
// ${variableName} is a template literal syntax in JavaScript/TypeScript that allows embedding expressions inside string literals, making it easier to construct strings with dynamic values.
// to execute this code: npx tsx fileName.ts

// retryCount = "one"; // This line would cause a TypeScript error because retryCount is typed as a number, and assigning a string to it violates the type constraint.

retryCount = retryCount + 1; 

// This line is valid and increments the retryCount by 1, demonstrating that variables declared with let can be reassigned.

console.log(`Updated Retry Count: ${retryCount}`); 

// This line prints the updated value of retryCount to the console, confirming that the reassignment was successful.

let myName = "John Doe"; // Inferring the type of myName as string based on the assigned value.
console.log('My Name: ' + myName);

const config = { retryLimit: 2 };
config.retryLimit = 3; // allowed
console.log(`Updated Config Retry Limit: ${config.retryLimit}`); // prints 3

// config = { retryLimit: 3 }; // error: reassigns config

if (retryCount === 0) {
  const retryMessage = `Retry ${retryCount}`;
  console.log(retryMessage);
}

// retryMessage is not available here