function maxMin(arr){
    let max = -Infinity;
    let min = Infinity;
    for(let i =0; i<arr.length ; i++){
        if(arr[i]>max){
            max = arr[i];
        }
        if(arr[i]<min){
            min = arr[i];
        }
    }
    return max -min;
}
console.log(maxMin([1, 5, 3, 9]));
let arr = [-5, -1, -10]
let res = arr.sort((a,b)=>  a-b)
console.log(arr[arr.length -1] - arr[0]);
