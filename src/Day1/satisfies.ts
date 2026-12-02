type BrowserConfig = {
  browser: "chromium" | "firefox" | "webkit";
  retries: number;
};

const config = {
  browser: "chromium",
  retries: 2,
} satisfies BrowserConfig;

console.log(config.browser);
console.log(config.retries);