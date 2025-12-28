let number = 407;
let isCheck = true;
let temp = number
let count = 0;
let res = 0
let upd
while (temp > 0) {
    count++;
    temp = Math.floor(temp / 10);
}


temp = number
while (temp > 0) {
    upd = temp % 10;
    res = res + upd ** count;
    temp = Math.floor(temp / 10);
}
if (res != number) {
    isCheck = false
}
console.log(isCheck);

console.log(res);
console.log(count);




// let number = 407;
// let arr = String(number).split("");
// let res = arr.reduce((current, value) => {
//     return Number(current) + Number(value) ** arr.length;
// })
// if (res == number) {
//     console.log("Armstrong");
// }
// else {
//     console.log("Not Armstrong");
// }