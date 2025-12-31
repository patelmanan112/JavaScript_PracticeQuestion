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
      
      
      return arr1[arr1.length -k]
}
console.log(bubbleSort([7, 10, 4, 3, 20, 15] , 2));


function insertionSort(arr ,k) {
    for (let i = 0; i < arr.length; i++) {
        let max = arr[0];
        if (arr[i] > arr[i + 1]) {
            for (let j = i + 1; j > 0; j--) {
                if (arr[j] < arr[j - 1]) {
                    [arr[j], arr[j - 1]] = [arr[j - 1], arr[j]];
                }
                else {
                    break
                }
            }
        }
    }
    return arr[arr.length -k]
}
console.log(insertionSort([3, 1, 4, 2] , 2));
