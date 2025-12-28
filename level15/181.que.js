function sumOfOdd(arr){
    let sum =0;
    for(let value of arr){
        if(value%2!=0){
            sum+= value;
        }
    }
    return sum;
   
}
console.log(sumOfOdd([2, 2, 2]));
