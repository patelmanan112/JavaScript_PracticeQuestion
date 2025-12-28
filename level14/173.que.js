function negative(arr){
    let res = [];
    let neg = [];
    let pos = [];
    let j=0;
    for(let i=0; i<arr.length; i++){
        if(arr[i]<0){
           neg.push(arr[i])
        }
        else{
            pos.push(arr[i])
        }
    }
    res = [...neg , ...pos]
    console.log(res);
    
}
console.log(negative([1, -2, 3, -4, 0]));
