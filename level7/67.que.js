let arr = [2,2,5,5,5,5,6];
let target = 5;
let count =0;

for(let i=0; i<arr.length; i++){
    if(target === arr[i]){
        count++;
    }
}
var obj = {2:0 , 4:0 , 5:1 , 6:0};
let count1 =0;
for(let i=0; i<arr.length; i++ ){
    if(obj[arr[i]]){
        count1++
    }
}
 
console.log(count);
console.log(count1);