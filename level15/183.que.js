function rotate(arr, k) {
   let res =[]
   if (k > arr.length) {
      k = Math.floor(k % arr.length);
   }
   for (let i = arr.length-k; i < arr.length; i++) {
   res.push(arr[i]);
   }
   for(let i=0; i<arr.length -k; i++){
      res.push(arr[i]);
   }
   return res
}

console.log(rotate([1, 2, 3, 4, 5], 8));