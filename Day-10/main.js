//filter
//The filter() method creates a new array containing only those elements that meets or specify a condition.

// array.filter((elements)=>{
// return condition
// }) 

// let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] //2 4 6 8 10

// let evens = numbers.filter((element) => {
//     return element % 2 == 0
// })

// console.log(evens)

//find numbers greater than 10 
//filter students who passed.create an array of 5 student datas.



//filter students who passed.create an array of 5 student data

// const stud = [
//     { name: "Dikshya", marks: 70 },
//     { name: "Durga", marks: 20 },
//     { name: "Ram", marks: 40 },
//     { name: "Sita", marks: 30 },
//     { name: "Hari", marks: 70 },
// ];
// const passed = stud.filter((studs) => {
//     return studs.marks >= 40;
// })
// console.log(passed);

//object destructuring
//It allows you to extract properties from an object and store them in variables easily.

//without object destructuring

// let user = {
//     name: "dikshya",
//     batch: 2078
// }

// console.log(user.name)

// using object destructuring 


let user = {
    names: "dikshya",
    batch: 2078
}

const { names, batch } = user

console.log(names)
console.log(batch)


//create an array of a product with id name price category brand stock and discount and extract product id price stock and discount.
