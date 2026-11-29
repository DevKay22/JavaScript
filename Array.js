//Slice in array

let fruits = ["Banana", "Orange", "Lemon", "Apple", "Mango"];
// console.log(fruits.slice(1, 3)); // Output: ["Orange", "Lemon"]

// console.log(fruits.slice(1));
// console.log(fruits.slice(1, 4));    

// console.log(fruits.slice(-2));

console.log(fruits.slice(-4, -1 ));


// console.log(fruits.slice(2));    // Output: ["Lemon", "Apple", "Mango"]
// console.log(fruits.slice(-2));   // Output: ["Apple", "Mango"]

// The splice() method can be used to add or remove elements from an array. 
// It modifies the original array and returns the removed elements (if any). 
// The syntax for splice() is as follows:    

let fruits2 = ["Banana", "Orange", "Lemon", "Apple", "Mango"];
console.log(fruits2.splice(2, 1)); // Output: ["Lemon"]
