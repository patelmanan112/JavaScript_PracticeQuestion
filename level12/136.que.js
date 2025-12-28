function largestDigit(num){
    let temp = num;
    let max = 0;
    let upd
    while(temp>0){
            max++
      temp = Math.floor(temp/10);
        
    }
    return max==3? true:false;
}
console.log(largestDigit(100));
