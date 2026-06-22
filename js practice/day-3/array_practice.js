let myArr = [1, 2, 3, 4, 5]
//normal loop
for (let i = 0; i < myArr.length; i++) {
    let ele = myArr[i]
    console.log("element is ", ele)
}
//forEach loop
myArr.forEach(
    //callback function
    (ele, i) => {
        console.log("inside forEach loop:", i, "ele=", ele)
    }
)
//map loop
let modifiedArr = myArr.map(
    //callback function
    (ele, i) => {
        console.log("inside map loop:", i, "ele=", ele)
        return ele * 2;
    }
)
console.log("modified array : ", modifiedArr)

let colour=["red","green","blue"];
//find
let foundColour=colour.find(
    (ele)=>{
        return ele ==="green";
    }
)
console.log("found colour is ", foundColour);

//filter
let filteredColour=colour.filter(
    (ele)=>ele.includes("e")      //for uppercase E, use ele.includes("E") and vicecersa

    
)   
console.log("filtered colour is ", filteredColour)
//reduce : summation or combimation of all elements in an array
let ages =[10,20,30,40];
let multiplyRes=ages.reduce(
    (acc,ele)=>{
        return ele*acc;
    },1//initial value of acc is 1
)
        console.log("acc:", multiplyRes)