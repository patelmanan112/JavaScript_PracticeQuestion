let arr = [1,0,5,4,7,12];
let target  = 10;
let isCheck = true;
for(let i=0; i<arr.length ; i++){
    if(arr[i] === target){
      isCheck = true;
      break;
    }
    else{
        isCheck = false
    }
}
  console.log(isCheck);
  console.log(arr.includes(target));