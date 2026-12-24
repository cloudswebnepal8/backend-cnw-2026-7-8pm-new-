//ternary operator
//the ternary operators are the shorthand for the if else statement.

//syntax
// condition ? expressionIfTrue : expressionIfFalse

// let age = 20
// let result = age >= 18 ? "You are eligible for voting system" : "Not eligible for voting system."
// console.log(result)

//even or odd checking

// let num = 10;
// let result = num % 2 === 0 ? "Even" : "Odd";
// console.log(result)




//spread operator
//The spread operator (...) is used to expand elements of an array or properties of an object.


// example : copy an array
let numbers = [1, 2, 3, 4, 5, 6, 7]

let newArray = [...numbers]


console.log(newArray)

//create an array with two variables fruits and vegetables and merge them with spread operator and display their values.

let fruits = ["apple", "banana", "pomegranate"]
let vegetables = ["potatoes", "tomatoes"]

let combinedArrays=[...fruits,...vegetables]
console.log(combinedArrays)


//output
// ["apple", "banana", "pomegranate","potatoes", "tomatoes"]

//create an object with a student variable and update object with additional property
//using spread operator.