// Task 1 – Update an object's age from 25 to 26 immutably using spread operator.

const person = {
    name: "Beezim",
    age: 25
};

const updatedPerson = {
    ...person,
    age: 26
};

console.log(updatedPerson);


// Task 2 – Add a new hobby to a person's hobbies array immutably.

const hobbies = ["Reading", "Gaming"];

const updatedHobbies = [...hobbies, "Drawing"];

console.log(updatedHobbies);


// Task 3 – Remove the last element from an array immutably.

const numbers1 = [10, 20, 30, 40];

const newNumbers1 = numbers1.slice(0, -1);

console.log(newNumbers1);


// Task 4 – Replace the second element in an array immutably.

const numbers2 = [10, 20, 30, 40];

const newNumbers2 = [
    numbers2[0],
    50,
    ...numbers2.slice(2)
];

console.log(newNumbers2);


// Task 5 – Change a nested property address.city in an object immutably.

const profile = {
    name: "Beezim",
    address: {
        city: "Kathmandu",
        country: "Nepal"
    }
};

const updatedProfile = {
    ...profile,
    address: {
        ...profile.address,
        city: "Pokhara"
    }
};

console.log(updatedProfile);


// Task 6 – Add a new key-value pair to an object immutably.

const car = {
    brand: "Toyota",
    model: "Corolla"
};

const updatedCar = {
    ...car,
    color: "White"
};

console.log(updatedCar);


// Task 7 – Remove a property deletedAt from an object immutably.

const file = {
    name: "document.txt",
    size: "2MB",
    deletedAt: "2026-06-21"
};

const { deletedAt, ...updatedFile } = file;

console.log(updatedFile);


// Task 8 – Merge two arrays immutably into a new array.

const array1 = [1, 2, 3];

const array2 = [4, 5, 6];

const mergedArray = [...array1, ...array2];

console.log(mergedArray);


// Task 9 – Merge two objects immutably into a new object.

const object1 = {
    a: 1,
    b: 2
};

const object2 = {
    c: 3,
    d: 4
};

const mergedObject = {
    ...object1,
    ...object2
};

console.log(mergedObject);


// Task 10 – Update a specific object in an array of objects immutably (by id).

const users = [
    {
        id: 1,
        name: "Ram"
    },
    {
        id: 2,
        name: "Shyam"
    },
    {
        id: 3,
        name: "Hari"
    }
];

const updatedUsers = users.map(user =>
    user.id === 2
        ? { ...user, name: "Sita" }
        : user
);

console.log(updatedUsers);