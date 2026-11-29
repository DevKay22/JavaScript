// JavaScript Assignment: Arithmetic Operators
// Instructions
// Create assignment.js. Use console.log() for answers and comments.
// Part A
// 1. Create num1=25 and num2=5. Calculate sum, difference, product, quotient, remainder, and
// num1 raised to power num2.
let num1 = 25;
let num2 = 5;
//sum
let sum = num1 + num2;
console.log('The value of sum is:', sum);
//difference
let difference = num1 - num2;
console.log('The value of difference is:', difference);
//product
let product = num1 * num2;
console.log('The value of product is:', product);
//quotient -> Division
let quotient = num1 / num2;
console.log('The value of quotient is:', quotient);
//remainder -> Modulus
let remainder = num1 % num2;
console.log('The value of remainder is:', remainder);
//exponentiation
let exponentiation = num1 ** num2;
console.log('The value of exponentiation is:', exponentiation);


// 2. Scores: Math=85, English=72, Science=90. Calculate total and average.
let mathScore = 85;
let englishScore = 72;
let scienceScore = 90;
let totalScore = mathScore + englishScore + scienceScore;
console.log('The total score is:', totalScore);
let averageScore = totalScore / 3; //mean of the scores
console.log('The average score is:', averageScore);

// Part B
// 3. 8 notebooks at n350 each. Find total cost.
let numberOfNotebooks = 8;
let costPerNotebook = 350;
let totalCost = numberOfNotebooks * costPerNotebook;
console.log('The total cost of notebooks is:', totalCost);


// 4. Cost price n120,000, profit n18,500. Find selling price.
let costPrice = 120000;
let profit = 18500;
let sellingPrice = costPrice + profit;
console.log('The selling price is:', sellingPrice);

// 5. 47 pizza slices, 6 slices per person. 
// Find complete servings and leftover slices.
let totalSlices = 47;
let slicesPerPerson = 6;
let completeServings = Math.floor(totalSlices / slicesPerPerson);
let leftoverSlices = totalSlices % slicesPerPerson;
console.log('Complete servings:', completeServings);
console.log('Leftover slices:', leftoverSlices);

// Part C
// 6. Predict then run:
// console.log(18 % 5); 3
// console.log(9 ** 2); 81
// console.log(20 / 4); 5
// console.log(15 + 8 * 2); 31

// 7. What does console.log(30/0) print? Explain in one sentence.
// It prints Infinity. The result of dividing any non-zero number by zero is infinity in JavaScript.

// Part D
// Create your own real-life example using at least four arithmetic operators.

// Bonus
// Calculate: (12 + 8) * 5 - (18 / 3).
let bonusResult = (12 + 8) * 5 - (18 / 3);
console.log('The result of the bonus calculation is:', bonusResult);
