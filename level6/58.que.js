let arr = [-1,5,20,73,4,-2];
let str = "";
for(let i=0; i<arr.length; i++){
    if(arr[i]<0){
        str  = str + " " + arr[i];
    }
}
console.log(str);