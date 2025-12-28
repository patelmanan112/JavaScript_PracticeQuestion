// let str = "hello aeioud 12er";
// let asc = ""
// for(let i=0; i<str.length ; i++){
  
//     if(str[i] == 'a' || str[i] == 'e' || str[i] == 'i' || str[i] == 'o' || str[i] == 'u' || str[i] == 'A' || str[i] == 'E' || str[i] == 'I' || str[i] == 'O' || str[i] == 'U'){
//         continue;
//     }
  
//     asc += str[i];
// }
// console.log(asc);



// let inc = "aeiouAEIOU";
// let newAs = ""
// for(let i=0; i<str.length ; i++){
//     if(inc.includes(str[i])){
//         continue;
//     }
//     newAs += str[i];
// }
// console.log(newAs);


// var vowels = {
//     a:1, e:1, i:1, o:1, u:1 , A:1 , E:1 , I:1, O:1 , U:1,
// }

// for(let i=0; i<str.length; i++){
//    let char = str[i];
//    if(vowels[char]){
//     continue;
//    }
// }










// let str="hello";
// let str1="";
// for(let i=0;i<str.length;i++){
//     let char=str[i];
//     if(char!="a" && char!="e" && char!="i" && char!="o" && char!="u" && char!="A" && char!="E" && char!="I" && char!="O" && char!="U"){
//         str1+=char;
//     }
// }
// console.log(str1);


// let str="hello";
// let str1="aeiouAEIOU";
// let str2="";
// for(let i=0;i<str.length;i++){
//     let char=str[i];
//     if(str1.includes(char)){
//         continue;
//     }
//     else{
//         str2+=char;
//     }
// }
// console.log(str2);


// let str="hello";
// let obj={"a":1,"e":1,"i":1,"o":1,"u":1,"A":1,"E":1,"I":1,"O":1,"U":1,};
// let str1="";
// for(let i=0;i<str.length;i++){
//     // let char=str[i];
//     if(obj[str[i]]){
//        continue;
//     }
//  str1+=str[i];
// }
// console.log(str1);



// let str="hello";
// let str1="";
// for(let i=0;i<str.length;i++){
//     let char=str.charCodeAt(i);
//     if(char!=97 && char!=101 && char!=105 && char!=111 && char!=117 && char!=65 && char!=69 && char!=73 && char!=79 && char!=85){
//         char=String.fromCharCode(char);
//         str1+=char;
//     }
// }
// console.log(str1);



let str="hello";
let vowels="aeiouAEIOU";
let str1=str;
for(let i=0;i<vowels.length;i++){
    str1=str1.replaceAll(vowels[i],"");
    console.log(str1);
}
console.log(str1);