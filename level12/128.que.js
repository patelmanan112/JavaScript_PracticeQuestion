function divisible(num , count){
  
    if(num<=1){
        return count 
    }
      if(num%2==0 && num%5==0){
        count++;
    }
    return divisible(num-1 , count);
}
console.log(divisible(9 , 0));
