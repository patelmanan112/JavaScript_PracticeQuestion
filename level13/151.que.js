function longestLength(str) {
    let arr = [];
    let count = 0;
    let arrSen = [];
    let sen = "";
    let track ;
    for (let i = 0; i < str.length; i++) {

        if (i == str.length - 1 && str[i] != " ") {
            sen += str[i];
            count++
            arr.push(count);
            arrSen.push(sen)
        }
        else if (str[i] != " ") {
             sen += str[i];
            count++;

        }
        else if (count > 0) {
            arrSen.push(sen)
            arr.push(count);
            count = 0;
            sen = ""
        }
    }
    // console.log(arr);
    // console.log(arrSen);
    
    let min = arr[0];
    for (let j = 0; j < arr.length; j++) {
        if (arr[j] < min) {
            min = arr[j];
            track = j
        }
    }
    return arrSen[track];
}
console.log(longestLength("Manan patel  ce se"));
