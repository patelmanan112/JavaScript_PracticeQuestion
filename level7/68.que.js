let arr = [1,2,3,5,5];
let isCheck = true;

for(let i=0; i<arr.length-1 ; i++){
    if(arr[i+1]>=arr[i]){
        isCheck =true;
    }
    else{
        isCheck = false
        break
    }
}
console.log(isCheck);

