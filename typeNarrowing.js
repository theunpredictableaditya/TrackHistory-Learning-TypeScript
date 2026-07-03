"use strict";
// process of refining variable's type on the basis of conditional block
// allows you to write safe and precise code
function functionExample(value) {
    // console.log(value.toUpperCase()); //Error 
    if (typeof value === "string") {
        console.log(value.toUpperCase());
    }
    else {
        console.log(value.toFixed(2));
    }
}
// functionExample("hello")
// functionExample(18.285796)
// instanceof operator
class Dog {
    bark() {
        console.log("Woof!!");
    }
}
class Cat {
    meow() {
        console.log("Meoe!!");
    }
}
function animalSound(animal) {
    if (animal instanceof Dog) {
        animal.bark();
    }
    else {
        animal.meow();
    }
}
const D1 = new Dog();
const C1 = new Cat();
const manager = {
    id: 15,
    name: "Aditya",
    department: "Development",
    role: "Senior Developer"
};
console.log(manager);
