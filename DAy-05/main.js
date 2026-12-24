//an arrow function is a shorter way to write a function in javascript .

// Basic syntax 

// const functionName = (parameter) => {

// your code

// }

// const greet = (name) => {
//     console.log("Hello , " + name)
// }
// greet("Dikshya")
// greet("Sashank")
// greet("Rubina")
// greet("Ashish")
// greet("Hemanta")

//wap to find the square of  numbers a and b using arrow function 

// const square = (a, b) => {
//     console.log("Square of a : " + (a * a))
//     console.log("Square of b : " + (b * b))
// }
// square(9, 8)
// square(7, 6)

//callback function
//A callback function is a function passed as an argument to another function and executed inside that function.

//main function
function greet(name, callback) {
    console.log("Hello , " + name);
    callback()
}

//callback function
function welcome() {
    console.log("Welcome to javascript class.")

}

greet("Dikshya", welcome)


//numbers a and b
//main function - calculate 
//callback function - add , substract and multiply 