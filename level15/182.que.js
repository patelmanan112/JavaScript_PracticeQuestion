function swap(arr , i , j){
    let temp = arr[i]
    arr[i] = arr[j];
    arr[j] = temp;
    return arr
    
}
// console.log(swap([1, 2, 3, 4] , 1,3));
let arr = ['a', 'b' , 'c' ] ;
let i=0;
let j=1;
if(i !=j){
arr[i] = arr[i] + arr[j];
arr[j] = arr[i] - arr[j];
arr[i] = arr[i] -arr[j];
}
console.log(arr);
