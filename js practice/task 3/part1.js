// Task 1 
function multiply(a, b) {
    return a * b;
}

console.log(multiply(4, 5));


// Task 2 

function getFullName(firstName, lastName) {
    return `${firstName} ${lastName}`;
}

console.log(getFullName("Beezim", "Magar"));


// Task 3 
function isEven(num) {
    return num % 2 === 0;
}

console.log(isEven(8));
console.log(isEven(7));


// Task 4 
function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

console.log(capitalize("hello"));


// Task 5 

function calculateArea(radius) {
    return 3.14 * radius * radius;
}

console.log(calculateArea(5));


// Task 6 

function getInitials(firstName, lastName) {
    return `${firstName[0].toUpperCase()}.${lastName[0].toUpperCase()}.`;
}

console.log(getInitials("Dipak", "Shrestha"));


// Task 7 

function fahrenheitToCelsius(f) {
    return (f - 32) * 5 / 9;
}

console.log(fahrenheitToCelsius(98));


// Task 8 

function reverseString(str) {
    return str.split("").reverse().join("");
}

console.log(reverseString("JavaScript"));


// Task 9 

function findMax(arr) {
    return Math.max(...arr);
}

console.log(findMax([10, 50, 25, 100, 75]));


// Task 10 

function formatDate(year, month, day) {
    return `${day}/${month}/${year}`;
}

console.log(formatDate(2026, 6, 21));