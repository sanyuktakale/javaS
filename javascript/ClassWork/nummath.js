//Nmber
let num = 102.2754

console.log(num.toFixed(1)); //round up pint values
console.log(num.toPrecision(5)); //get given value of total single number of one number 
let numStr = num.toString() //Convert number to String
console.log(numStr);
console.log(typeof numStr);


console.log(Number.isInteger(num)); //check value is integer or not
console.log(Number.isNaN(num)); // check value is number or not
console.log(Number.isFinite(num)); // check value is finite or not

console.log(Number.MAX_VALUE);
console.log(Number.MIN_VALUE);
console.log(Number.POSITIVE_INFINITY);
console.log(Number.NEGATIVE_INFINITY);
console.log(Number.NaN);


//Math
console.log();
console.log(Math.round(8.7)); // Rounds to nearest integer 
console.log(Math.ceil(8.2));  // Rounds UP 
console.log(Math.floor(8.9)); // Rounds DOWN
console.log(Math.trunc(8.9)); // Removes decimal 

console.log(Math.pow(2, 3)); // calculate power
console.log(Math.sqrt(16));  // calculate Square root
console.log(Math.cbrt(27));  // calculate Cube root
console.log(Math.abs(-7)); //  Positive value
console.log(Math.sign(-5)); //  Sign of number

console.log(Math.min(1, 2, 3, 0)); // Smallest number
console.log(Math.max(1, 2, 3, 0)); // Largest number

let a = Math.random(); // select Random number between 0-1
console.log(a);     