const testTitle: string = "product loads";
const statusCode: number = 200;
const isEnabled: boolean = true;
const noResult: null = null;
const notProvided: undefined = undefined;

function printTestTitle(title: string): void {
  console.log(`Test title: ${title}`);
} // void return type indicates that this function does not return any value

console.log(`Status code: ${statusCode}`);
console.log(`Enabled: ${isEnabled}`);
console.log(`No result: ${noResult}`);
console.log(`Not provided: ${notProvided}`);
printTestTitle(testTitle);

const missingNote: undefined = undefined;
const emptyMessage: null = null;

console.log(`Missing note: ${missingNote}`);
console.log(`Empty message: ${emptyMessage}`);