let arr = [1,2,3,4,5,6,7,8];
let arrNew = [];
for(let i=0; i<arr.length; i++){
    if(arr[i]%2!=0){
        arrNew.push(arr[i]);
    }
}
// console.log(arrNew);


// data give the value of the array , index gives the index number , array gives whole array too

let arr2 = arr.filter((data , index , array)=>{
    // console.log(index);
    console.log(array);
 return data%2!=0 
}

)
// console.log(arr2);


