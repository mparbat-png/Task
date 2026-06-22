
// Task 1 – Variables and Template Literals


let firstName = "Beezim";
let lastName = "Magar";

let message = `Hello, ${firstName} ${lastName}!`;
console.log(message);


// Task 2 – let and const Scope

{
    let x = 10;
    console.log("Inside block (let):", x);
}

// console.log("Outside block (let):", x); // Error: x is not defined

{
    const y = 20;
    console.log("Inside block (const):", y);
}

// console.log("Outside block (const):", y); // Error: y is not defined


// Task 3 – Arrow Function Simple


const greet = (name) => {
    return `Hello, ${name}!`;
};

console.log(greet("Beezim"));


// Task 4 – Arrow Function with Multiple Parameters

const multiply = (a, b) => {
    return a * b;
};

console.log(multiply(5, 6));


// Task 5 – Object Destructuring

const person = {
    name: "Beezim",
    age: 18,
    country: "Nepal"
};

const { name, country } = person;

console.log(name);
console.log(country);


// Task 6 – Array Destructuring

const numbers = [10, 20, 30, 40];

const [first, second] = numbers;

console.log(first);
console.log(second);


// Task 7 – Default Parameters


function sayHello(name = "Guest") {
    return `Hello, ${name}!`;
}

console.log(sayHello("Beezim"));
console.log(sayHello());


// Task 8 – Rest Operator (Sum of Numbers)


function sumAll(...numbers) {
    let sum = 0;

    for (let num of numbers) {
        sum += num;
    }

    return sum;
}

console.log(sumAll(1, 2, 3, 4));


// Task 9 – Spread Operator with Arrays


const array1 = [1, 2, 3];
const array2 = [4, 5];

const mergedArray = [...array1, ...array2];

console.log(mergedArray);


// Task 10 – Merge and Destructure Objects


const obj1 = {
    a: 1,
    b: 2
};

const obj2 = {
    c: 3,
    d: 4
};

const mergedObject = {
    ...obj1,
    ...obj2
};

const { a, d } = mergedObject;

console.log(a);
console.log(d);