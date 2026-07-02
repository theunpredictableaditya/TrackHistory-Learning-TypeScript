// way to define a contract shape of any object
// Interface for an function 
interface MathOperation {
    (x: number, y: number): number;
}

const add : MathOperation = (a, b) => a + b;

// console.log(add(5, 7));

// Interface for classes 
interface Vehicles {
    start(): void;
    stop(): void;
}

class Car implements Vehicles{
    start(): void {
        console.log("Car started");
    }
    stop(): void {
        console.log("Car stopped");
    }
}

const myCar = new Car();
// myCar.start();
// myCar.stop();

interface Movie {
    name: string,
    ratings: number,
    genre: string
}

const movie1: Movie = {
    name: "Brand New Day",
    ratings: 8.8,
    genre: "Action"
}

console.log(movie1);