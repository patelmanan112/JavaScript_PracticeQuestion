// function rotate(arr ,k){

// for(let i=0; i<k ; i++){
//    let countAr = arr.shift(arr[i]);
//    arr.push(countAr);
    
// }

// return arr
// }
// console.log(rotate([1, 2, 3 , 4, 5] , 1));


function rotate(arr, k) {
   let res =[]
   if (k > arr.length) {
      k = Math.floor(k % arr.length);
   }
 
   for(let i=k; i<arr.length; i++){
      res.push(arr[i]);
   }
     for (let i = 0; i <k; i++) {
   res.push(arr[i]);
   }
   return res
}

console.log(rotate([1, 2, 3, 4, 5], 2));