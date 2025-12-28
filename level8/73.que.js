let arr = [2,3,4,5];
let arr1  = [3,4,5,6,7];

let res = [...arr,...arr1];
console.log(res);

let res2 = arr.concat(arr1);
console.log(res2)
console.log(arr)
let newAr = arr.splice(0).concat(arr1);
console.log(newAr);
console.log(arr)
let arr2 = [];
console.log("new method");
for(let i=0; i<arr.length ; i++){
    arr2.push(arr[i])
}
console.log(arr2)
for(let i=0; i<arr1.length ; i++){
    arr2.push(arr1[i]);
}
console.log(arr2)