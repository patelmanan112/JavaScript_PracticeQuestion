function max(arr){
    let max = arr[0];
    let indexMax =0;
    arr.forEach((value , index) => {
       if(value>max){
        max = value
        indexMax = index
       }
        
    });
    return indexMax
}
console.log(max([42]));
