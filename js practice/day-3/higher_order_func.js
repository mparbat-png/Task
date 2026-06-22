// higher order function : those functions which takes another function as an argument or returns a function 
//example
//arr:array,operation: function
let applyOperation=(arr,operation)=>{
    return arr.map(operation)
}
let myArr=[1,2,3,4,5]
let double = applyOperation(mynumbers,
    (e,i)=>e*e
)
console.log("double:",double)
let cubeRes=applyOperation(mynumbers,
    (e,i)=>e*e*e
)
console.log("cube:",cubeRes)
// 1. Multiply two numbers
function multiply(a, b) {
  return a * b;
}
