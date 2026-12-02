const title: string = "Mohit";
const url: string = "https://example.com";
const retryLimit: number = 2;
const enabledFlag: boolean = true;
const statusCode: number [] = [200, 201, 404]; // array of numbers
const viewport: [number, number] = [1024, 768]; // tuple of two numbers

console.log(`Title: ${title}`);
console.log(`URL: ${url}`);
console.log(`Retry Limit: ${retryLimit}`);
console.log(`Enabled Flag: ${enabledFlag}`);
console.log(`Status Codes: ${statusCode}`);
console.log(`Viewport: ${viewport[0]}x${viewport[1]}`);

let attemptCount: number = 0;
//attemptCount = "one"; // invalid

attemptCount = attemptCount + 1; // valid

console.log(`Attempt Count: ${attemptCount}`);
