function largestDigit(num){
    let temp = num;
    let max = 0;
    let upd
    while(temp>0){
        upd = Math.floor(temp%10);
        if(upd%2==0){
            max++
        }
      temp = Math.floor(temp/10);
        
    }
    return max;
}
console.log(largestDigit(134133223));
