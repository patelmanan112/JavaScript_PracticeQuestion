function pamgram(str) {
    let count = 0;
    let obj = {};
    str = str.toUpperCase()
    for (let i = 0; i < str.length; i++) {
        if (str[i] == ' ' || str[i] >= 0 && str[i] <= 9) {
            continue
        }
        if (obj[str[i]] == undefined) {
            obj[str[i]] = 1;
        }
    }
    // console.log(obj);
    for (let char in obj) {
        count++;
    }
    return 26 == count

}
// console.log(pamgram("The quick q brown fox jumps over a lazy dog222"));


// ===============M2==================//
// let string = "The quick brown fox jumps over a lazy dog"
// let obj3 = string.replaceAll(" ", "").toLowerCase().split("").sort()
// console.log(obj3);


function pangram(str) {
    let arr = str.toLowerCase().split("").sort();
    let ascii = 97;
    for (let i = 0; i < arr.length; i++) {
        let check = arr[i].charCodeAt();
        if (ascii == check){
            ascii++;
        }
    }
    console.log(ascii >= 123 ? true : false);
}
pangram("The quick brown fox jumps over a lazy dog");

// ===============M3==================//

