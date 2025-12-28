let str = "Js hjhJJ101";
let newStr = "";
// for(let i=0; i<str.length ; i++ ){
//     let asc = str.charCodeAt(i);
//     // console.log(asc)
//     if(asc>=65 && asc<=90){
//         asc = asc +32;
//     }
//     else if (asc>=97 && asc<=122){
//         asc = asc -32;
//     }
//     newStr += String.fromCharCode(asc);
// }
// console.log(newStr);




// let str = "Js 101";
// let newStr1 = "";
// for(let i=0; i<str.length ; i++ ){
//     let asc = str[i];
//     // console.log(asc)
//     if(asc>="A" && asc<="Z"){
//         asc = asc +32;
//     }
//     else if (asc>="a" && asc<="z"){
//         asc = asc -32;
//     }
//     newStr1 += asc;
// }
// console.log(newStr1);

let newStr2 = "";
for(let i=0; i<str.length; i++){
    if(str[i] == str[i].toUpperCase()){
       
         newStr2 += str[i].toLowerCase();
    }
    else if(str[i] == str[i].toLowerCase()){
      
         newStr2 += str[i].toUpperCase();;
    }
   
}
console.log(newStr2);