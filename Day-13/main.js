//spread operator

// let student = {
//     name: "Ashish",
//     age: 21,
//     Batch: 2078
// }

// let updatedstd = {
//     ...student,
//     course: "Artificial Intelligence"
// }

// console.log(updatedstd)

//synchronous and asynchronous operation in javascript


//Synchronous  javacript
//it executes one task at a time.The next task waits until the current task completes.

// console.log("Start")
// console.log('We are learning synchronous javascript.')
// console.log("End")


// console.log("Firstly , complete payment.")

// function preparingFood() {
//     console.log("Starting..")

//     for (i = 0; i < 3; i++) {
//         console.log("Preparing order....")

//     }
//     console.log("Momo is ready")

// }
// preparingFood()

// console.log("order delivered.")


//asynchronous javascript
//it allows certain task or operations to run without blocking or stopping the execution of other operation or subsequent code .

console.log("First task is being executed until 1sec completes.")   //1s

setTimeout(() => {
    console.log("Second task is being executed with 3seconds.Let this task be run on bakcground.")
    
}, 2000);

console.log("Third task is being executed.")  //1s
