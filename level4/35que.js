// var n = "number";
// var nuw = n.toUpperCase('');

// console.log(nuw)


// new way not using toupper case

let str = "Hello";
let res = "";


for (let i = 0; i < str.length; i++) {
    let value = str.charCodeAt(i);
    if (value >= 97 && value <= 122) {9
        res = res + String.fromCharCode(value - 32);
    }
    else {
        res = res + str[i];
    }
}
console.log(res)