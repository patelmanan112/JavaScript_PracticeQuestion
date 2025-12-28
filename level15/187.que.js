function selectionSort(arr1){
let max = arr1[0];
let min;
    for(let i = 0; i<arr1.length; i++){   // 
        for(let j=0; j<arr1.length -i; j++){
            // let arrVar = arr1.length -i-1;
            if(arr1[j]>max){
               min = max;
               max = arr1[j]   
               console.log(max);
            }
                arr1[arrVar] = max;
                arr1[j] = min;
       }
    }
      console.log(arr1);
    //   return arr1
}
console.log(selectionSort([1,4,5,54,2,5,72,89]));