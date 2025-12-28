let arr = [1,2,3,4];
let str = "";
console.log(arr.join(" "))

console.log(...arr)

for(let i=0; i<arr.length; i++){
    str = str + " " + arr[i];
}
console.log(str);