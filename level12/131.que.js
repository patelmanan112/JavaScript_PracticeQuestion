function largestDigit(num){
    let temp = num;
    let max = 0;
    let upd
    while(temp>0){
        upd = Math.floor(temp%10);
        if(upd>max){
            max = upd
        }
      temp = Math.floor(temp/10);
        
    }
    return max;
}
console.log(largestDigit(13413));
console.log(Math(12.6));
