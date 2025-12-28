function sumOfEven(arr){
    let sum =0;
    for(let value of arr){
        if(value%2==0){
            sum+= value;
        }
    }
    return sum;
   
}
console.log(sumOfEven([2, 1, 2]));

let arr = [2, 1, 2];
let result = arr.reduce((crt, nxt)=>{
    if(nxt%2==0){
     return crt + nxt
    }
   else{
     return crt
   }
}, 0)
console.log(result);
