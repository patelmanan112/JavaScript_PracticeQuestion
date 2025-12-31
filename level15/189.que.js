function bubbleSort(arr1 , k){


    for(let i =0; i<arr1.length; i++){
        for(let j=0; j<arr1.length -i-1 ; j++){
            if(arr1[j]>arr1[j+1]){    // 54>2 
                let temp = arr1[j];   // temp = 54
                arr1[j]=  arr1[j+1] ;
                arr1[j+1] = temp;
            }
       
        }
    }
      
      
      return arr1[k-1]
}
console.log(bubbleSort([1,4,5,54,2,5,72,89] , 3));
