// data types in js 

// a. primitive data types - number,string,boolean ,undefined .

// let age = 18
// const firstName = "Ajay sir"
// var isloggedIn = true
// console.log(age) //18
// console.log(typeof age)

// console.log("First name : " + firstName)
// console.log(typeof firstName)

// console.log("User is Logged In : " + isloggedIn)



// b.non primitive data types - objects, functions, arrays

// create an object with variable name as studentName and store name,address and faculty of student inside it.
//object is a non primitive data type that stores data in the form of key-value pairs(properties)

// let studentName = {
//     name: "Denish Chaudhary",
//     address: "Bhaktapur",
//     faculty: "BCA"
// }

// console.log(studentName)

// arrays 
//array is a non primitive data type that stores multiple values in an ordered collection where each value can be accessed using an index.

//Create an array with variable name as fruits and display the value of third index

const fruits = ["apple", "banana", "pomegranate"]
console.log(fruits[0])  //apple

fruits[3] = "grapes"
console.log(fruits)


//create an array with a variable name as StudentDatas storing information of three students with their id, name , faculty and batch 

let studentDatas = [
    {
        id: 123,
        name: "Denish",
        faculty: "csit",
        batch: 2078
    },
    {
        id: 1234,
        name: "Dibesh",
        faculty: "csit",
        batch: 2078
    },
    {
        id: 12345,
        name: "Binayak",
        faculty: "csit",
        batch: 2078
    }
]
console.log(studentDatas)