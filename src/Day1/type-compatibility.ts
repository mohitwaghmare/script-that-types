const actualResponse = {
  status: 200,
  message: "OK",
  durationMs: 45,
};

const expectedResponse: {
  status: number;
  message: string;
} = actualResponse;

console.log(`Status: ${expectedResponse.status}`);
console.log(`Message: ${expectedResponse.message}`);

const statusCodes: number[] = [200, 201, 404];
console.log(`Codes: ${statusCodes.join(", ")}`);

// const wrongStatus: { status: number } = { status: "200" };
// const wrongArray: number[] = ["200"];
// be strict with types, TypeScript will throw an error if you try to assign a value of the wrong type to a variable. The above lines are commented out because they would cause type errors.