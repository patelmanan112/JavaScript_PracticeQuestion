function min(arr){
    let min = arr[0];
    let indexMin =0;
    arr.forEach((value , index) => {
       if(value<min){
        min = value
        indexMin = index
       }
        
    });
    return indexMin
}
console.log(min([-5, -2, -10]));