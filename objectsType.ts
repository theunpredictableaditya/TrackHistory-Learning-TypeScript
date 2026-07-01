// structured datatype representinng properties of something interms of key and value pair 
// properties of an object can have their own specific datatypes

const person : {firstName : string; lastName: string; age: number; address: string} = {
    firstName: "Aditya",
    lastName: "Gupta",
    age: 18,
    address : "USA"
}

// console.log(typeof person)

// return object as a function
function printUser() : {name: string, age: number} {
    return {
        name: "Aditya",
        age: 19
    }
}

const res = printUser();
console.log(res);