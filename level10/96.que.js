let obj = {math: 80, science: 90, english: 70}
let count =0;
let sum = 0;
let arr = Object.values(obj);
for(let value of arr){
    console.log(value);
    sum+= value;
    count++
}
console.log(count);
console.log(sum);

