function countString(arr){
    let arr1 = [];
    let count =0;
    for(let value of arr){
        console.log(value);
        arr1.push(value.length);
    }
   for(let i=0; i<arr1.length ; i++){
    if(arr1[i]>3){
      count++
    }
   }
    return count
}
console.log(countString(["hi", "hello", "hey", "Java"]));
