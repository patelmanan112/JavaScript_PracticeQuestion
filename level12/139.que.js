function largestDigit(num){
    let temp = num;
    let sum =0;
    let upd
    while(temp>0){
        upd = Math.floor(temp%10);
       sum+=upd
      temp = Math.floor(temp/10);
        
    }
    return num%sum ==0? true: false;
}
console.log(largestDigit(19));
