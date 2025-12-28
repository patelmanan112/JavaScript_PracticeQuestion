function sumOfEven(num , sum){
   
    if(num<=0){
        return sum
    }
    if(num%2==0){
        sum += num
    }
    return sumOfEven(num-1 , sum)
}
 let sum =0;
 console.log(sumOfEven(4,0));
 