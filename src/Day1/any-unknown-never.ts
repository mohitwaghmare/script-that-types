const unchecked: any = "hello";
console.log(`Runtime type of unchecked: ${typeof unchecked}`);

// For a type-checking experiment, uncomment this line, run tsc, then comment it again:
// unchecked.toFixed();

const incoming: unknown = "hello";

// For a type-checking experiment, uncomment this line, run tsc, then comment it again:
// incoming.toUpperCase();

if (typeof incoming === "string") {
  console.log(incoming.toUpperCase());
}

function stopWithError(message: string): never {
  throw new Error(message);
}

console.log("This prints before the error is thrown.");
// stopWithError("Demonstrating never");