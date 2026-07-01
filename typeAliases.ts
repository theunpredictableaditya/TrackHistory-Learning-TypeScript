// way to create a new name for an existing datatype
// type Person = {
//     name: string,
//     readonly age: number,
//     email?: string
// };

// function printPerson(person: Person) {
//     console.log(`Name: ${person.name}, Age: ${person.age}, Email: ${person.email}`);
// }

// const myPerson: Person = { name: "Aditya", age: 19, email: "a@a.xom"};
// printPerson(myPerson);

// the readonly property

//Error
// myPerson.age = 18;


// Intersection Types
// way to combine multiple types into one denoted by "&" sign

type Person = {
    name: string,
    age: number
}

type Employee = {
    id: number,
    title: string
}

type personEmployee = Person & Employee;

const PE1: personEmployee = {
    name: "Aditya",
    age: 18,
    id: 1015,
    title: "Software Engineer"
}

// console.log(PE1);

// Union |
// let myVar: string | number;

// myVar = 20;
// console.log(myVar);
// myVar = "Aditya";
// console.log(myVar);

let unionPE: Person | Employee;
unionPE = {
    name: "Aditya",
    age: 20,
    id: 456
}

console.log(unionPE);