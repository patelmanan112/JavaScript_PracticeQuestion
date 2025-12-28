let arr = [4,56,4,5,10];
let arrNew = [];
for(let i=0; i<arr.length; i++){
    arrNew.push(arr[i]);
}
console.log(arrNew);

var arrCopy = [...arr];
console.log(arrCopy);
var arrMap =arr.map((data)=> data);
console.log(arrMap);
console.log(arr.slice(0));