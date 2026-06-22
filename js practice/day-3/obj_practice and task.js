let student={
    name:"dhwasuu dear",//keys=name,age,country and values=dhwasuu dear,15,nepal
    age:15,
    country:"nepal",    
}
//coverting to key arrays
let keys=Object.keys(student);
console.log("keys are ", keys); 
let values=Object.values(student);
console.log("values are ", values); 

//converting to entries array [keys , values]
let entries=Object.entries(student);
console.log("entries are ", entries); 

//destructure [a,b]=[23,32]
//entries loop
entries.forEach(
    ([k,v],index)=>{
        console.log("key is ", k, "value is ", v);
    }
)
//normal loop
for(let i=0;i<entries.length;i++){
    let [k,v]=entries[i];
    console.log("key is ", k, "value is ", v);
}
//for each loop
entries.forEach(
    ([k,v],index)=>{
        console.log("key is ", k, "value is ", v);
    }
)   
//map loop
let modifiedEntries=entries.map(
    ([k,v],index)=>{ 
        console.log("key is ", k, "value is ", v);
        return [k,v.toString().toUpperCase()];//converting value to uppercase string
    }   
)
console.log("modified entries are ", modifiedEntries);  
//filter loop
let filteredEntries=entries.filter(
    ([k,v],index)=>{
        console.log("key is ", k, "value is ", v);
        return v.length > 5; // filtering entries where value length is greater than 5
    }
)
console.log("filtered entries are ", filteredEntries);  
//find loop
let foundEntry=entries.find(
    ([k,v],index)=>{
        console.log("key is ", k, "value is ", v);
        return v.length > 5; // finding the first entry where value length is greater than 5
    }
)
console.log("found entry is ", foundEntry);     

