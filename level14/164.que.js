function checkEven(arr){
    let check = true
    for(let value of arr){
        if(value%2==0){
           check= true
        }
        else{
            check = false
            return check
        }
    }
    return check
}
console.log(checkEven([2, 45, 6]));
