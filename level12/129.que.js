function perfect(num , count,sum){
    if(count==num){
        return num === sum ? true : false
    }
   else if(num%count==0){
        sum += count
    }
 
  
    return perfect(num , count+1 , sum)
}
console.log(perfect(6,0 ,0));
