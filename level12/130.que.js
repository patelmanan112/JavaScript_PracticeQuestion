function largestDigit(num1 , num2){
    let range = Math.min(num1 , num2);
 let GCD=1;
 for(let i = range; i>=1 ; i--){
    if(i%num1 ==0 && i%num2 ==0){
        GCD = i;
        break;
    }
 }
 console.log(GCD==1);
 
}
largestDigit(12,18)