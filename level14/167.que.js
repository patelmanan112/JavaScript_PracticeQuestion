function checkNumber(arr, k) {
    let check = 0
    for (let value of arr) {
        if (value > k) {
            check++
        }
    }
    return check
}
console.log(checkNumber([1, 2, 5, 3], 1));
