function emptyString(arr){
let res = [];
for(let value of arr){
    if(value == ""){
        continue;
    }
    res.push(value);
}
return res
}
// console.log(emptyString(["a", "", "b", "", "c"]));
let arr = ["a", "", "b", "", "c"]
let spliceRes = arr.splice(1,2);
console.log(spliceRes);


let result = arr.filter((data)=>{
    return data !=""
})
console.log(result);
