let str = "Radar";
let res = "";
let ha = 0;
let j = 0;

for (let i = str.length - 1; i > j; i--) {
    if (str[i] === str[j]) {
    }
    else {
        ha = 1
        break;

    }
    j++;
}
if (ha == 1) {
    console.log(" Not Palindrome");
}
else {
    console.log("  Palindrome");
}