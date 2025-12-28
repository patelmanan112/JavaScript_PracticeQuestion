let str = "Hello";
let res = "";
let rav = str.split("").reverse().join("");
console.log(rav)



for(let i= str.length -1; i>=0; i--){
    res = res + str[i];
}
console.log(res);