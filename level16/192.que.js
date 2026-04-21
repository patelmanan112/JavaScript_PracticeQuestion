function binarySearch(arr, k) {
    let i = 0;
    let j = arr.length - 1;
    var storeFirst;
    var storeLast;
    let avg = Math.floor((i + j) / 2);
    if (avg<= j) {
        while (arr[j] >= arr[avg]) {
            if (arr[j] == k) {
                storeLast = j
                
                break
            }
            j--
        }
    }
  if(avg>i) {
        while (arr[i] <= arr[avg]) {
            if (arr[i] == k) {
                storeFirst = i
                break
            }
            i++
        }
    }
    return       storeFirst == undefined? 0:storeLast - storeFirst +1
}
console.log(binarySearch([1, 1, 5, 5, 7], 5));
