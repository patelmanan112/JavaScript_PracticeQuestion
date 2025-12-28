let arr = [20,19, 2, 40];
let min = arr[0];
let secMin;
for(let i=0; i<arr.length; i++){
    if(arr[i]<min){
        secMin = min
        min = arr[i];
        
    }
}
console.log(secMin);