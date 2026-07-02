// // classes
// // class Person{
// //     name: string;
// //     age: number;

// //     constructor(name: string, age: number){
// //         this.name = name;
// //         this.age = age;
// //     }
// // }

// // const person = new Person("Aditya", 19);    

// // person.age = 20;
// // console.log(person)

// // Access Modifiers 

// class Human {
//     private first: string;
//     public last: string;
//     protected age: number

//     constructor(first: string, last: string, age: number){
//         this.first = first;
//         this.last = last;
//         this.age = age;
//     }

//     getName(): string{
//         return `first: ${this.first}, las:${this.last} Age: ${this.age}`;
//     }
// }

// let P1 = new Human("Aditya", "Gupta", 18);

// class Person extends Human {
//     constructor(first: string, last: string, age: number){
//         super(first, last, age);
//     }
// }

// const Aditya = new Person("Aditya", "Gupta", 18);
// console.log(Aditya); 


// Getters and Setters

class MyClass {
    private _myProperty: number = 0;

    get myProperty(): number{
        return this._myProperty
    }

    set myProperty(value: number){
        this._myProperty = value;
    }
}

const myInstance = new MyClass();

console.log(`Current value is: ${myInstance.myProperty}`);
myInstance.myProperty = 20;
console.log(`Current value is: ${myInstance.myProperty}`);