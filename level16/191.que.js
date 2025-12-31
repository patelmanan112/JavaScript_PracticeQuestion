function binarySearch(arr, k) {
    let i = 0;
    let j = arr.length - 1;
    let avg = Math.floor((i + j) / 2);
    if (arr[avg] > arr[i]) {
        while (arr[j] > arr[avg]) {
            if (arr[j] == k) {
                return j
            }
            j--
        }
    }
    if (arr[avg] == k) {
        return avg
    }
    else {
        while (arr[i] < arr[avg]) {
            if (arr[i] == k) {
                return i
            }
            i++
        }
    }
    return -1
}
console.log(binarySearch([1, 3, 5, 7, 9], 5));









// function binarySearch(arr, k) {
//     let low = 0;
//     let high = arr.length - 1;

//     while (high >= low) {
//         let mid = Math.floor((low + high) / 2);

//         if (arr[mid] > k) {
//             high = mid - 1;
//         }
//         else if (arr[mid] < k) {
//             low = mid + 1;
//         }
//         else {
//             console.log(mid);
//             return;
//         }
//     }
//     console.log(-1)
// }
// binarySearch([1, 3, 5, 7, 9], 5)

