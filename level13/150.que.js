function longestLength(str) {
    let arr = [];
    let count = 0;
    for (let i = 0; i < str.length; i++) {

        if (i == str.length - 1 && str[i] != " ") {
            count++
            arr.push(count);
        }
        else if (str[i] != " ") {
            count++;
            

        }
        else if (count > 0) {
            arr.push(count);
            count = 0;
        }
    }
    console.log(arr);

    let max = arr[0];
    for (let j = 0; j < arr.length; j++) {
        if (arr[j] > max) {
            max = arr[j];
        }
    }
    return max;
}
console.log(longestLength("Manan patel is ce student"));
