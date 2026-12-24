// array methods 
// map and filter 

//map method 
//The map method is used to create a new array by performing an operation on every element of the original array .

// // map syntax 
// Array.map((element) => {
//     return newValue;

// })

let numbers = [1, 2, 44, 55, 66]  // original array

const result_square = numbers.map((num) => {
    return num * num
})

console.log(result_square)


//create an array of 5 user's name and convert their names to uppercases.

let users = ["ashish", "sashank", "hemanta", "dikshya", "rubina"]
let unames = users.map((name) => {
    return name.toUpperCase()
})

console.log(unames)

//create an array of 5 objects with name and marks properties and display only student names

let userData = [
    {
        name: "Ashish",
        marks: 99
    },
    {
        name: "Sashank",
        marks: 98
    },
    {
        name: "Rubina",
        marks: 97
    },
    {
        name: "Ashish",
        marks: 99
    },
    {
        name: "Ashish",
        marks: 99
    }
]

const userNames = userData.map((nameUser) => {
    return nameUser.name

})

console.log("User's name : " , userNames)