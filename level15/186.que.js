function bubbleSort(arr1){


    for(let i =0; i<arr1.length; i++){
        for(let j=0; j<arr1.length -i-1 ; j++){
            if(arr1[j]>arr1[j+1]){    // 54>2 
                let temp = arr1[j];   // temp = 54
                arr1[j]=  arr1[j+1] ;
                arr1[j+1] = temp;
            }
       
        }
    }
      console.log(arr1);
      return arr1[arr1.length -2]
}
console.log(bubbleSort([10 , 27,3]));


