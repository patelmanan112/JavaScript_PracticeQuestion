var n = "nUmbEr";
var nuw = n.toLowerCase('');
console.log(nuw)


// new way not using toLowerCase 

let str = "Hello";
let res = "";


for (let i = 0; i < str.length; i++) {
    let value = str.charCodeAt(i);
    console.log(value);
    if (value >= 65 && value <= 90) {
        res = res + String.fromCharCode(value + 32);
    }
    else {
        res = res + str[i];
    }
}
console.log(str);
console.log(res);