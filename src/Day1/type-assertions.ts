const whatWorks: unknown = "login works"; // unknown type;

const whatWorksString = whatWorks as string; // Type assertion to string

console.log(whatWorksString.toUpperCase()); // Now we can safely call string methods

const config = { browser: "chromium" } as const;
// config.browser = "firefox"; // TypeScript error

console.log(config.browser);

const mystery: unknown = "hello";
const unchecked = mystery as any;

console.log(unchecked.toUpperCase()); // HELLO

// unchecked.toFixed();

const match = ["chromium", "firefox"].find(
  (browser) => browser === "webkit"
);

if (match === undefined) {
  console.log("Browser not found");
} else {
  console.log(match!.toUpperCase()); // CHROMIUM
}