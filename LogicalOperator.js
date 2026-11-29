// Logical operators are used to combine 
// two or more conditions in programming. 
// They allow you to evaluate multiple
//  expressions and return a boolean value based on
//  the combined result. The most common logical operators are:

// 1. AND (&&): The AND operator returns true
//  if both conditions are true, and false otherwise.

// Example:
let age = 25;
let hasID = false;
let isEligible = age >= 18 && hasID;
// console.log('Is the person eligible?: ' + isEligible);


// 2. OR (||): The OR operator returns true
// if at least one of the conditions is true, and false otherwise.      

let isStudent = false;
let isSenior = true;
let hasDiscount = isStudent || isSenior;
// console.log('Does the person have a discount?: ' + hasDiscount);                


// 3. NOT (!): The NOT operator negates the value of a condition.

let isRaining = false;
let isNotRaining = !isRaining;
// console.log('Is it not raining?: ' + isNotRaining);         

// 4. Combining Logical Operators: You can combine multiple logical operators to create more complex conditions.

let temperature = 25;
let isSunny = true;
let isWarmAndSunny = (temperature > 25) && isSunny;
console.log('Is it warm and sunny?: ' + isWarmAndSunny);    

