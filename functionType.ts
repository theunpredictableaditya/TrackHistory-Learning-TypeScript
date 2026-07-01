// Regular Function With DataType
function greet(person: string = "Anonymous"): string{
    return `Hello ${person}`;
}

// Arrowed Function With DataType
const sum = (a: number, b: number): number => a + b;

// console.log(sum(7, 10));

// Function With Void Data Type With Return Type Nothing
function voidFunc(message: string): void{
    console.log(`Message: ${message}`)
}

voidFunc("Kya Be Halwe");

// Never Keyword That Is Used To denote a function that will bnot return anything and also different than the void datatype
// A function that always  throws an error 
// A function with an infinite loop 
// A variable that can never have a value   

function throwError(message: string): never{
    throw new Error(`message: ${message}`);
}

function infinite(message: string): never{
    while(true){}
}

let x: never;
function neverReturns(): never{
    while(true){}
}
x = neverReturns(); 
