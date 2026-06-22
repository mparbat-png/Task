// Task 1 – Write a higher-order function repeat(action, times)
// that calls action function times times.

function repeat(action, times) {
    for (let i = 0; i < times; i++) {
        action();
    }
}

repeat(() => console.log("Hello"), 3);


// Task 2 – Create a function operate(arr, fn)
// that applies fn to each element using map.

function operate(arr, fn) {
    return arr.map(fn);
}

console.log(operate([1, 2, 3], num => num * 2));


// Task 3 – Write a function filterBy(arr, conditionFn)
// that returns filtered array using the provided condition.

function filterBy(arr, conditionFn) {
    return arr.filter(conditionFn);
}

console.log(filterBy([1, 2, 3, 4, 5], num => num % 2 === 0));


// Task 4 – Create a higher-order function logger(fn)
// that logs "before" and "after" calling fn.

function logger(fn) {
    return function () {
        console.log("before");
        fn();
        console.log("after");
    };
}

const sayHi = logger(() => console.log("Hi"));

sayHi();


// Task 5 – Write a function createAdder(x)
// that returns a new function adding x to its argument.

function createAdder(x) {
    return function (y) {
        return x + y;
    };
}

const addFive = createAdder(5);

console.log(addFive(10));


// Task 6 – Create a higher-order function sortBy(arr, key)
// that sorts array of objects by given key.

function sortBy(arr, key) {
    return [...arr].sort((a, b) => a[key] - b[key]);
}

const students = [
    { name: "Ram", age: 20 },
    { name: "Hari", age: 18 },
    { name: "Shyam", age: 22 }
];

console.log(sortBy(students, "age"));


// Task 7 – Write a function pipeline(...functions)
// that chains multiple functions (apply one after another).

function pipeline(...functions) {
    return function (value) {
        return functions.reduce((result, fn) => fn(result), value);
    };
}

const result = pipeline(
    num => num + 2,
    num => num * 3
);

console.log(result(5));


// Task 8 – Create a higher-order function withTax(taxRate)
// that returns a function to add tax to price.

function withTax(taxRate) {
    return function (price) {
        return price + price * taxRate;
    };
}

const addVAT = withTax(0.13);

console.log(addVAT(100));


// Task 9 – Write a function debounce(fn, delay)
// that delays function execution (basic version).

function debounce(fn, delay) {
    return function () {
        setTimeout(fn, delay);
    };
}

const delayedMessage = debounce(
    () => console.log("Executed after delay"),
    2000
);

delayedMessage();


// Task 10 – Create a higher-order function memoize(fn)
// that caches results of expensive pure functions.

function memoize(fn) {
    const cache = {};

    return function (value) {
        if (cache[value] !== undefined) {
            return cache[value];
        }

        cache[value] = fn(value);

        return cache[value];
    };
}

const square = memoize(num => num * num);

console.log(square(5));
console.log(square(5));