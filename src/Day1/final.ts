// Inferred type: TypeScript figures out that this is a string.
const testTitle = "Login works";

// Explicitly written types:
const testUrl: string = "https://example.com";
const retryLimit: number = 3;
const isEnabled: boolean = true;
let retryCount: number = 0;

// let allows this value to change.
retryCount += 1;

// An array holds several values of the same type.
const statusCodes: number[] = [200, 201, 404];

// A tuple has two positions, each holding a number.
const viewport: [number, number] = [1024, 768];

// as const tells TypeScript these settings should stay exact.
const fixedSettings = {
  browser: "chromium",
  retries: 2,
} as const;

// satisfies checks that these settings have the required shape.
type BrowserSettings = {
  browser: string;
  retries: number;
};

const browserSettings = {
  browser: "firefox",
  retries: 1,
} satisfies BrowserSettings;

console.log(`Test title: ${testTitle}`);
console.log(`Test URL: ${testUrl}`);
console.log(`Retry limit: ${retryLimit}`);
console.log(`Enabled: ${isEnabled}`);
console.log(`Retry count: ${retryCount}`);
console.log(`Status codes: ${statusCodes.join(", ")}`);
console.log(`Viewport: ${viewport[0]}x${viewport[1]}`);
console.log(`Fixed browser: ${fixedSettings.browser}`);
console.log(`Settings browser: ${browserSettings.browser}`);

// unknown needs a check before we use the value as text.
const unknownText: unknown = "login passed";

if (typeof unknownText === "string") {
  console.log(`Checked text: ${unknownText.toUpperCase()}`);
}

// as string tells TypeScript to treat this value as text.
const rawText: unknown = "assertion example";
const assertedText = rawText as string;

console.log(`Asserted text: ${assertedText.toUpperCase()}`);

// as any opts out of TypeScript's checks for this value.
const looseText = "hello" as any;

console.log(`Any text: ${looseText.toUpperCase()}`);

// Experiment: uncomment this, run the type check, then comment it again.
// TypeScript won't catch the mistake, but running it would cause an error.
// looseText.toFixed();

// find might not find a match, so ! tells TypeScript to trust us.
// This works because "chromium" is in the list.
const foundBrowser = ["chromium", "firefox", "webkit"].find(
  (browser) => browser === "chromium"
);

console.log(`Found browser: ${foundBrowser!.toUpperCase()}`);

// void means this function doesn't return a useful value.
function printSummary(title: string): void {
  console.log(`Summary: ${title} completed.`);
}

printSummary(testTitle);

// never means this function throws instead of finishing normally.
function stopWithError(message: string): never {
  throw new Error(message);
}

console.log("The next line intentionally throws an error.");
//stopWithError("This error is expected for the never example.");