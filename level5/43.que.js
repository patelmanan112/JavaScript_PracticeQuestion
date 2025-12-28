// let str = "Manan";
// let ch = 's';
// let check = str.includes('a');


// console.log(check)
// let isChar = true;

// for(let i=0; i<str.length ; i++){
//     if(str[i] == 'a'){
//        isChar = true;
//     }
//     else{
//        isChar = false;;
//     }
// }
// console.log(isChar);

let str = "Manan";
let isChar = true;

for (let i = 0; i < str.length; i++) {
   // console.log(str[i])
   if (str[i] == 'a') {
      isChar = true;
      break;
   }
   else {
      isChar = false;;
   }
}
console.log(isChar);
