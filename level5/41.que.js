let str = "  Hello Good Morning                             Manan  ";
let check;
let count =1;
let leng = str.length;
// check = str.trim().split(" ");
// console.log(check.length);
// console.log(check);

// for(let i=0; i<str.length; i++){

//     let rev =str.charCodeAt(i);
//     if(str[0] == " " || str[leng-1] == " "){
//     if(rev == 32){
//         count++;  
//     }
//   }
// }
// console.log(count);


for(let i=0; i<str.length; i++){
    if(str[i] === " " && str[i-1] !== " "){
        count++;
    }
}
console.log(count);

// for(let i=0; i<check.length; i++){
//     if(check[i] !==""){
//         count++;
//     }
// }
// console.log(count);