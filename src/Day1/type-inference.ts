let retryCount = 0; // inferred as number
retryCount = retryCount + 1;

const browserName = "Chrome"; // inferred as "Chrome"
const statusCodes = [200, 201, 404]; // inferred as number[]

const config = {
  retryLimit: 2,
  enabled: true,
}; // inferred object shape

const isSuccessful =
  statusCodes[0] >= 200 && statusCodes[0] < 300; // inferred as boolean

console.log(`Retry Count: ${retryCount}`);
console.log(`Browser Name: ${browserName}`);
console.log(`Status Codes: ${statusCodes.join(", ")}`);
console.log(`Config: ${JSON.stringify(config)}`);
console.log(`Is Successful: ${isSuccessful}`);