// allows to make functions that works with different dataTypes

// function to return string number boolean any of them
function printInfo<T>(jaadu: T): T {
    return jaadu;
}

// console.log("String", printInfo<string>("Aditya"));
// console.log("Number", printInfo<number>(6));
// console.log("Boolean", printInfo<boolean>(false));

function printItems<T>(x: T, y: T): [T, T] {
    return [x, y];
}

// console.log(printItems<string>("Aditya", "Gupta"));
// console.log(printItems<number>(15, 16));
// console.log(printItems<boolean>(true, false));

function filterArray<T>(array: T[], condition: (item: T) => boolean ){
    return array.filter((item) => condition(item));
}

const numberArray: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9]
console.log(filterArray<number>(numberArray, (num) => num % 2 === 0 ))

const stringArray: string[] = ["apple", "banana", "cherry", "axe", "ankle"];
console.log(filterArray<string>(stringArray, (fruit) => fruit[0] === "a"));

interface Fruit{
    name: string;
    color: string;
}

const fruitArray: Fruit[] = [
    {name: "Apple", color: "Red"},
    {name: "Banana", color: "Yellow"},
    {name: "cherry", color: "Red"},
    {name: "Orange", color: "Orange"}
]

console.log(filterArray<Fruit>(fruitArray, (fruit) => fruit.color === "Red"));