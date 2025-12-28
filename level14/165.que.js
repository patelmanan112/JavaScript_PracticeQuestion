function checkEven(arr){
    let check = true
    for(let value of arr){
        if(value%2==0){
           check= true
           return check
        }
        else{
            check = false
            
        }
    }
    return check
}
console.log(checkEven([21, 45, 61]));
