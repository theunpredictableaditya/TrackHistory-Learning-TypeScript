// process of refining variable's type on the basis of conditional block
// allows you to write safe and precise code

// TYPE GAURD
// common examople is typeof 
type MyType = string | number;

function functionExample(value: MyType): void{
    // console.log(value.toUpperCase()); //Error 
    if(typeof value === "string"){
        console.log(value.toUpperCase());
    } else {
        console.log(value.toFixed(2));
    }
}

// functionExample("hello")
// functionExample(18.285796)


// instanceof operator
class Dog{
    bark() :  void {
        console.log("Woof!!");
    }
}

class Cat{
    meow(): void {
        console.log("Meoe!!");
    }
}

function animalSound(animal: Dog | Cat) : void {
    if(animal instanceof Dog){
        animal.bark();
    } else {
        animal.meow();
    }
}

const D1 = new Dog();
const C1 = new Cat();
// animalSound(D1);
// animalSound(C1);


// Intersection Types
type Employee = {
    id: number;
    name: string;
}

type Manager = {
    department: string;
    role: string;   
}

type EmployeeManager = Employee & Manager;

const manager: EmployeeManager = {
    id: 15,
    name: "Aditya",
    department: "Development",
    role: "Senior Developer"
}

console.log(manager);