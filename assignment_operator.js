//Assignment operator is used to assign a value to a variable.
//  The assignment operator is represented by the equal sign (=). 
// It takes the value on the right and assigns it to the 
// variable on the left.

let x = 5; // Assigns the value 5 to the variable x
let FathiaTask = 'Do the laundry'; // Assigns the string 'Do the laundry'
//  to the variable fathiaTask

x += 10; // Adds 10 to the current value of x and 
// assigns the result back to x
//let x = x + 10; // This is equivalent to the above statement
// console.log('The value of x is: ' + x);

x -= 3; // Subtracts 3 from the current value of x and
// assigns the result back to x
//let x = x - 3; // This is equivalent to the above statement
console.log('The value of x is: ' + x);

x++; // Increments the value of x by 1
//let x = x + 1; // This is equivalent to the above statement
console.log('The value of x is: ' + x);

x--; // Decrements the value of x by 1
//let x = x - 1; // This is equivalent to the above statement
console.log('The value of x is: ' + x);

++x; // Pre-increment: Increments the value of x by 1 before using it
//let x = x + 1; // This is equivalent to the above statement
console.log('The value of x is: ' + x);

--x; // Pre-decrement: Decrements the value of x by 1 before using it
//let x = x - 1; // This is equivalent to the above statement
console.log('The value of x is: ' + x);


//Differences between pre-increment/decrement and
//  post-increment/decrement operators
let y = 5;
console.log('The value of y before incrementing is: ' + y);
let z = y++; //y = y+1    
// Post-increment: Assigns the current value of y to z, 
// then increments y by 1
console.log('The value of y is: ' + y);
console.log('The value of z is: ' + z);

let a = 10;
console.log('The value of a before incrementing is: ' + a);

let b = ++a; // Pre-increment: Increments a by 1, then assigns the new value to b
console.log('The value of a is: ' + a);
console.log('The value of b is: ' + b);

