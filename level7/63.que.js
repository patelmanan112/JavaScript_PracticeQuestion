let arr = [4,56,4,5,10];
let arrNew = [];
for(let i=arr.length-1; i>=0; i--){
    arrNew.push(arr[i]);
}

console.log(arrNew);
let i=0;
let j=arr.length-1;
while(i<=j){
   [ arr[i] , arr[j] ]= [arr[j] , arr[i]];
    i++;
    j--;
}
console.log(arr)