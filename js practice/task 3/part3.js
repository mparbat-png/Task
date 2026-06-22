// Task 1 – Use map to double all numbers in [1, 2, 3, 4, 5].

const numbers1 = [1, 2, 3, 4, 5];

const doubledNumbers = numbers1.map(number => number * 2);

console.log(doubledNumbers);


// Task 2 – Use filter to get all even numbers from [1, 2, 3, 4, 5, 6].

const numbers2 = [1, 2, 3, 4, 5, 6];

const evenNumbers = numbers2.filter(number => number % 2 === 0);

console.log(evenNumbers);


// Task 3 – Use reduce to calculate the sum of [10, 20, 30, 40].

const numbers3 = [10, 20, 30, 40];

const sum = numbers3.reduce((total, number) => total + number, 0);

console.log(sum);


// Task 4 – Use find to get the first object with age > 18 from an array of user objects.

const users1 = [
    { name: "Ram", age: 16 },
    { name: "Shyam", age: 20 },
    { name: "Hari", age: 25 }
];

const adultUser = users1.find(user => user.age > 18);

console.log(adultUser);


// Task 5 – Use forEach to log each element of ["apple", "banana", "orange"] with its index.

const fruits = ["apple", "banana", "orange"];

fruits.forEach((fruit, index) => {
    console.log(index, fruit);
});


// Task 6 – Use map to extract only names from an array of user objects.

const users2 = [
    { name: "Ram", age: 18 },
    { name: "Shyam", age: 22 },
    { name: "Hari", age: 25 }
];

const names = users2.map(user => user.name);

console.log(names);


// Task 7 – Use filter to get products with price < 100 from an array of product objects.

const products = [
    { name: "Pen", price: 20 },
    { name: "Book", price: 120 },
    { name: "Bag", price: 80 }
];

const cheapProducts = products.filter(product => product.price < 100);

console.log(cheapProducts);


// Task 8 – Use reduce to find the maximum value in an array of numbers.

const numbers4 = [10, 50, 30, 90, 40];

const maxValue = numbers4.reduce((max, number) => {
    return number > max ? number : max;
});

console.log(maxValue);


// Task 9 – Use map and filter together to get names of adults (age >= 18) in uppercase.

const users3 = [
    { name: "Ram", age: 15 },
    { name: "Shyam", age: 20 },
    { name: "Hari", age: 25 }
];

const adultNames = users3
    .filter(user => user.age >= 18)
    .map(user => user.name.toUpperCase());

console.log(adultNames);


// Task 10 – Use forEach to build an HTML unordered list string from an array of items.

const items = ["Laptop", "Phone", "Tablet"];

let htmlList = "<ul>";

items.forEach(item => {
    htmlList += `<li>${item}</li>`;
});

htmlList += "</ul>";

console.log(htmlList);