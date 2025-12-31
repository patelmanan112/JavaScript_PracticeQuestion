function insertionSort(arr) {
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
    return arr
}
console.log(insertionSort([3, 1, 4, 2]));
