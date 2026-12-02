const statusCode = 200;

console.log(statusCode === 200); // true
console.log(statusCode !== 200); // false
console.log(statusCode >= 200);  // true
console.log(statusCode < 300);   // true
                                                                        
const isSuccessful = statusCode >= 200 && statusCode < 300;

console.log(`Is Successful: ${isSuccessful}`); // true

const isOkOrCreated = statusCode === 200 || statusCode === 201;

console.log(`Is OK or Created: ${isOkOrCreated}`); // true

const isAuthenticated = false;

if (!isAuthenticated) {
  console.log("Sign in is required");
}

const isExpected = (statusCode === 200 || statusCode === 201) && isAuthenticated;

console.log(`Is Expected: ${isExpected}`); // false

const statusCodes = 404;

if (statusCode >= 200 && statusCode < 300) {
  console.log("Success");
} else if (statusCode >= 400 && statusCode < 500) {
  console.log("Client error");
} else {
  console.log("Something else");
}