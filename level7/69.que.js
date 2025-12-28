let arr = [200,200,200,19, 23, 40];
let max = Infinity
let secMax;
for(let i=0; i<arr.length; i++){
    if(arr[i]>max){
        secMax = max
        max = arr[i];
        
    }
}
// console.log(max);

console.log(secMax);

// let secMaxim = 0;
// for(let i=0; i<arr.length; i++){
//     if(secMaxim <arr[i] && max>secMaxim){
//         console.log(secMaxim)
//         secMaxim = arr[i];
//            console.log(secMaxim)
//     }
// }
// console.log( "max" +secMaxim)