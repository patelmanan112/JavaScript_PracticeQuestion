function checkNumber(arr){
    let check = true

    for(let value of arr){
       if(value>0){
       check = true
       }
     
       else{
        return false
       }
        
    }
    return check
}
console.log(checkNumber([1, 2,  5, 3]));
