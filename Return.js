//The return statement sends a value out of a function so that 
// the rest of the program can use it
// function add(a, b) {
//     console.log(a + b);
//     console.log("This line will not be executed because it is after the return statement.");
// }

// const result = add(12, 16);
// console.log(`The result is: ${result}`); // Output: The result is: 28


// function add(a, b) {
//     return a + b;
//     console.log("This line will not be executed because it is after the return statement.");
// }

// const result = add(12, 16);
// console.log(`The result is: ${result}`); // Output: The result is: 28

//Default parameters allow you to specify default values for function parameters.

function food(item = "Yam and Egg") {
    return(`I like to eat ${item}. It is my favorite food.`);
}

// console.log(food());
console.log(food("Rice and Chicken"));

function greet(name, greeting = "Hello") {
    return `${greeting}, ${name}!`;
}

console.log(greet("Fathia")); // Output: Hello, Fathia!
console.log(greet("Fathia", "C'est comment votre journee?")); // Output: C'est comment votre journee?, Fathia!  


//Assignment:
// 1. Create a function to subtract two numbers. The function should take two parameters and return the result of the subtraction. Call the function with different pairs of numbers and log the results 
// to the console.

//2. Default parameters allow you to specify default values for function parameters.
//  Create a function that takes two parameters, one of which has a default value. Call the function with and without the second parameter and log the results to the console.
//3. Create a function that takes three parameters and returns 
// a string that includes all three parameters. Call the function with different sets of arguments and log the results to the console.
//4. Create a function that takes an array as a parameter and returns the sum 
// of all the numbers in the array. Call the function with different arrays and log the results to the console.