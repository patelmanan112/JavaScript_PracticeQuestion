function checkNumber(arr){
    let poss =0;
    let neg =0;
    let zero =0;

    for(let value of arr){
       if(value>0){
        poss++
       }
       else if(value ==0){
        zero++
       }
       else{
        neg++
       }
        
    }
    return `negative : ${neg} Positive : ${poss} Zero : ${zero}`
}
console.log(checkNumber([1, -2, 0, 5, -3]));
