//pure function: those which do not has side effects i.e. does not depends on external variabale
//example
let calculateAreaOfRectangle=(length,breadth)=>{
    return length*breadth
}
let areaOfRect=calculateAreaOfRectangle(5,10);
console.log("area of rectangle is ", areaOfRect)
//impure function: those function that has side effects i.e. result of the function always depends on external variable
// example
const PI=3.14
let perimeterOfCircle=(radius)=>{
    return 2*PI*radius
}
let pc = perimeterOfCircle(20);
console.log("results of impure func")