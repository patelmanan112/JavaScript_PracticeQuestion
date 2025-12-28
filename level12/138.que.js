function sumOfSquare(num){
    let square=0;
    for(let i=1; i<=num ; i++){
        square = square + i*i*i
    }
    return square
}
console.log(sumOfSquare(2));
