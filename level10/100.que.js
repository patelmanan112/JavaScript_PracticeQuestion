let arr = [{name: "A", age: 127}, {name: "B", age: 20}, {name: "C", age: 18}];
let max = arr[0];

let res = arr.filter((value)=>{
    
    if(value["age"] >18){
        return value
    }
    
})
console.log(res);
