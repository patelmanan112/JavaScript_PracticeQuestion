function sumOfOdd(num , count){

    if(num<=0){
        return count
    }
    if(num%2===0 || num%3===0){
       count++
    }
    return sumOfOdd(num-1 , count)
}

 console.log(sumOfOdd(1,0));
 