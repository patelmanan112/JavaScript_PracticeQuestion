function stricty(arr){
    let check = true
  for(let i=0; i<arr.length-1 ; i++){
        if(arr[i]<arr[i+1]){
            check = true
        }
        else{
            return false
        }
  }
  return check
}
console.log(stricty([1]));
// →→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→→  /0/ 