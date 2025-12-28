let str = "HeLlo";
let count = 0;

for (let i = 0; i < str.length; i++) {
    let asci = str.charCodeAt(i);
    if (asci >= 65 && asci <= 90) {
        count++;
    }
}
console.log(count);

let count3 = 0;
for (let i = 0; i < str.length; i++) {
    let check = str[i].toUpperCase()

    if (check == str[i]) {
        count3++
    }
}
console.log(count3)