let arr = [2,3,3,5];
console.log(typeof arr[0])
let target = 3;
for(let i=0; i<arr.length; i++){
    if(arr[i]=== target){
        console.log(i);
        break;
    }

   

}
let res1 = arr.indexOf(3);
let res=arr.lastIndexOf(3);
 console.log(res)
 console.log(res1);