//data types in javascript include string, number, 
// boolean, null, undefined, 
// object, and symbol.

// 1. String: A string is a sequence 
// of characters enclosed in single or double quotes.
let name = 'Fathia'; //string
let surname = "Olafimihan"; //string
let city = 'Meaux';

// console.log(city);

let data_type = typeof name;
// console.log(data_type); 
// console.log('The data type of name is: ' + data_type); //interpolation

//2. Number: A number is a numeric value 
// that can be an integer or a floating-point number.
let age = 10;
let height = 5.99; //floating-point number

// console.log('The data type of age is: ' + typeof age);
// console.log('The data type of height is: ' + typeof height);

let amount = '40';
let price = 40;
// console.log('The data type of amount is: ' + typeof amount);
// console.log('The data type of price is: ' + typeof price);

//3. Boolean: A boolean is a data type that can have one
//  of two values: true or false.
let isGirl = false;
let isBoy = true;
// console.log('The data type of isGirl is: ' + typeof isGirl);
// console.log('The data type of isBoy is: ' + typeof isBoy);

//4. Null: Null is a special value that 
// represents the absence of any value or object.
let score = null;
let emptyValue = null;
// console.log('The data type of emptyValue is: ' + typeof emptyValue);
// console.log('The data type of score is: ' + typeof score);

//5. Undefined: Undefined is a special value that
// represents a variable that has been declared but has not been assigned a value.
let result;
console.log('The data type of result is: ' + typeof result);
let school = undefined;
// console.log('The data type of school is: ' + typeof school);

//6. Object: An object is a collection of 
// key-value pairs, where each key is a string 
// and each value can be any data type.
let person = {
    name: 'Fathia',
    age: 10,
    city: 'Meaux',
    isGirl: true
};
// console.log('The data type of person is: ' + typeof person); 

//7. Symbol: A symbol is a unique and immutable data type that can be used as an identifier for object properties.
let id = Symbol('id');
console.log('The data type of id is: ' + typeof id);