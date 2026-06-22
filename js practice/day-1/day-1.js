console.log("this is my code");
//variables: var,let,const
//dynamically typed data type
var a="hello";
console.log(a);
a=10;
console.log(a);

let b="true";
console.log(b);// print true
b=false;
console.log(b);//print false
 
const c= 3.14;
console.log(c); 
//if we try to change the value of c it will give error because const is constant and cannot be changed
//c=3.15; // this will give error       

//template literals
// Eg-1
const name1 = "beezim";
const name2 = "dhwasi";
const message = `${name1} and ${name2} are friends`;
console.log(message);

//Eg-2
const name3 = "dhwasii";
const greeting = `wassup ${name3}??`;
console.log(greeting);

//arrow functions
//Basic form
const message1= ()=>"basic form";
console.log(message1());

//with parameters
const subtract=(c,d)=>{
    return c-d;
}
console.log(subtract(10,5));

//with single parameter
const square=e=>e*e;
console.log(square(5));

//destructuring objects and arrays
//object destructuring
const person = {
    name: "beezim",
    age: 15,
    country: "nepal",
};
const { name, age } = person;//extracts name and age
console.log(name);
console.log(age);

//array destructuring
const numbers = [1, 2, 3, 4, 5];
const [first, second] = numbers;//extracts first and second elements
console.log(first);
console.log(second);

//default parameters
const greet=(name="Guest")=>{//defaault value for name is "Guest"
 return `Hello, ${name}!`;

} 
console.log(greet());//prints hello, Guest!
console.log(greet("beezim"));//prints hello, beezim!




//function scope examples
let f=10;
console.log(f);

let g=20;
console.log(g);
function add(f,g){
    var x=(f+g)
    console.log(x);
    return f+g;
    
}






