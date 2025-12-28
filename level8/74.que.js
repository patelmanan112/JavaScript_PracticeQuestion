let arr = [2,3,2,5];
let arr1  = [2,2,2,84];
let newArr = [];

for(let i=0; i<arr.length; i++){
    for(let j=0;  j<arr.length; j++){
    if(arr[i] == arr1[j]){
      if(!newArr.includes(arr[i]))
        newArr.push(arr[i]);
    }
}

}
console.log(newArr);


// let arr = [1,2,3,4];
// let arr2 = [1,2,2];

// let res = [];
// let i=0;
// let j=0;

// while(i<arr.length && j<arr2.length){
//     if(arr[i]==arr2[i]){
//         res.push(arr[i]);
//         i++;
//         j++;
//     }
//     else if(arr[i]>arr[j]){
//         i++;
//     }
//     else{
//         j++
//     }
// }
// console.log(res)