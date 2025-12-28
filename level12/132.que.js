function largestDigit(num){
    let temp = num;
    let min = 9;
    let upd
    while(temp>0){
        upd = Math.floor(temp%10);
        if(upd<min){
            min = upd
        }
      temp = Math.floor(temp/10);
        
    }
    return min;
}
console.log(largestDigit(13413));
