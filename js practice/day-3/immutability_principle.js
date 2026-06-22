let array = [56,45,34,57]
// array[3]=67;
let temp =[...array]
temp[3] =45;
console.log("org dat:",array)
console.log("temp data:",temp)
//in object
let obj = { name:"Beezim"}
//let tempObj=obj;here original obj change when tempObj change;
let tempObj = {...obj}
tempObj.name=tempObj.name.toUpperCase( );
console.log("org obj:",obj)
console.log("temp obj:",tempObj)
