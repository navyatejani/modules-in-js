// main.js

// Importing the user-defined module
const mathUtils = require('./mathUtils');

const a = 10;
const b = 5;

console.log(`Add: ${mathUtils.add(a, b)}`);
console.log(`Subtract: ${mathUtils.subtract(a, b)}`);
console.log(`Multiply: ${mathUtils.multiply(a, b)}`);
console.log(`Divide: ${mathUtils.divide(a, b)}`);
