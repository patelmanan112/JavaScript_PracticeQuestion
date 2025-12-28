function sumOfOdd(num , sum){
   
    if(num<=0){
        return sum
    }
    if(num%2!==0){
        sum += num
    }
    return sumOfOdd(num-1 , sum)
}
 let sum =0;
 console.log(sumOfOdd(4,0));
 