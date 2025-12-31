function selectionSort(arr1){

    for(let i = 0; i<arr1.length; i++){   // 
        let max = -Infinity
            let index =0
        for(let j=0; j<arr1.length -i; j++){
            
            // let arrVar = arr1.length -i-1;
            if(arr1[j]>max){
               max = arr1[j]   
               index =j
            }
               
       }
        [arr1[index] , arr1[arr1.length-i-1]] = [arr1[arr1.length-i-1] , arr1[index]];
    }
      return arr1
}
console.log(selectionSort([22,43,5667,423,76,4]));



// ---------------------- in increasing order -------------------

// function selectionSort(arr){
    
//     for(let i=0;i<arr.length;i++){
//        let max =i;

//        for(let j=i+1;j<arr.length;j++){
//          if(arr[j] < arr[max]){
//             max = j;
//          }
//        }
//        [arr[max] , arr[i]] = [arr[i] , arr[max]];
//     }
//     return arr;
// }

// console.log(selectionSort([3, 1, 4, 2]));



// --------------------------in decreasing order-----------------------

// function selectionSort(arr){
    
//     for(let i=0;i<arr.length;i++){
//        let max =i;

//        for(let j=i+1;j<arr.length;j++){
//          if(arr[j] > arr[max]){
//             max = j;
//          }
//        }
//        [arr[max] , arr[i]] = [arr[i] , arr[max]];
//     }
//     return arr;
// }

// console.log(selectionSort([3, 1, 4, 2]));


// ------------------------- using minimum value --------------------------


// function selectionSort(arr){
    
//     for(let i=0;i<arr.length;i++){
//        let min =i;

//        for(let j=i+1;j<arr.length;j++){
//          if(arr[j] < arr[min]){
//             min = j;
//          }
//        }
//        [arr[i] , arr[min]] = [arr[min] , arr[i]];
//     }
//     return arr;
// }

// console.log(selectionSort([3, 1, 4, 2]));