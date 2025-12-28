function automorphic(num){
    let temp1 = num;
    let newVar = Math.floor(temp1%10);
    let square = num*num;
    let temp = square;
    let upd = Math.floor(temp%10);
    
    return newVar == upd ? true:false
}
console.log(automorphic(625));
