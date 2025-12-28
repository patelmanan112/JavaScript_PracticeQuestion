function tripleNumber(arr){
    let arrNew = [];
    for(let value of arr){
        arrNew.push(value*3);
    }
    return arrNew
}
console.log(tripleNumber([1, 2, 3]));
