var n = "aeiou";
var count = 0;
while (n[count]) {
    if (n[count] == 'a' || n[count] == 'e' || n[count] == 'i' || n[count] == 'o' || n[count] == 'u') {
        count++;
    }
}
console.log(count);


let str = "javascript";

let str2 = "aeiouAEIOU";
let count = 0;
for (let i = 0; i < str.length; i++) {
    if (str2.includes(str[i])) {
        count++
    }
}
console.log(count);



// // random bc method 



// let str="optimization";
// //  console.log(str.charCodeAt(6));
// let count=0
// str2=str.toLowerCase();
// for(let char=0;char<str.length; char++){
// if(str2.charCodeAt(char) == 97 || str2.charCodeAt(char) == 101 || str2
// .charCodeAt(char) == 105 || str2.charCodeAt(char) == 111 || str2
// .charCodeAt(char) == 117 ){
// continue;
// }
// else{
// count++;
// }
// }
// console.log(count);