// Functions
function sum(a: number, b: number){
    return a + b;
}

// console.log(sum(7, 8));

// Arrowed Functions
const multiply = (a: number, b: number) => a * b;
// console.log(multiply(7, 8))

function greet( person: string = "Anonymous"){
    return `Hello ${person}`
}

console.log(greet("Aditya"));