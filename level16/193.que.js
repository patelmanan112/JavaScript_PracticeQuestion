function BruteForce(arr , k){
    for(let i=0; i<arr.length; i++){
        for(let j=0; j<arr.length; j++){
            if(arr[i]+ arr[j] == k){
                return true;
            }
        }
    }
    return false
}
console.log(BruteForce([4, 3, 3, 4],3));
