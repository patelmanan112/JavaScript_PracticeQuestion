// Method-1
let arr =  [2,6,52,53,6];
let max = arr[0];
for(let i=0; i<arr.length; i++){
    if(max<arr[i]){
        max = arr[i];
    }
}
console.log(max);

// Method-2
let max1=  arr.sort((a, b)=> a-b);
console.log(max1[max1.length-1]);

// Method-3
console.log(Math.max(...arr));