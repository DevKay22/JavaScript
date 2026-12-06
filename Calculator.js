// let nameStudent = "Fathia";
// console.log(`Hello, ${nameStudent}! Bon arrivee.`);

// function greetingStudent(nameStudent){
//     console.log(`Hello, ${nameStudent}! Bon arrivee.`);
// }

// console.log(greetingStudent("Fathia"));

//A function can have more than one parameter.
function greetingStudent(nameStudent, ageStudent, gradeStudent){
    console.log(`Hello, ${nameStudent}! You are ${ageStudent} years old and in grade ${gradeStudent}.`);
}

console.log(greetingStudent("Fathia", 10, 5));



//declare a function to add two numbers
function add(a, b){
    return a + b;
}

//call the function and log the result
let result = add(12, 16); 
console.log(`The result is: ${result}`); 

let result2 = add(5, 10);
console.log(`The sum of 5 and 10 is: ${result2}`);

//8 and 19



//declare a function to subtract two numbers: 1) 8 and 19, 2) 20 and 5, 3) 100 and 50, 4) 15 and 7