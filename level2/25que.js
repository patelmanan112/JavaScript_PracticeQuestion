let num =123321;
let temp =num;
let upd ;
let count =0;
while(temp!=0){
    upd = temp%10;
      count = count*10+ upd;
    temp = Math.floor(temp/10);
    
 
    // console.log(temp);
  
}
   if(num === count){
        console.log("Is Palindrome");
    }
    else{
        console.log("Not a Palindrome")
    }
console.log(count);


// var n =121;
// n = String(1234);
// let i=0;
// let j = n.length -1;
// while(i<=j){
//     if(n[i]=== n[j]){
//         i++;
//         j--;
//     }
//     else{
//         console.log("Not a Palindrome");
//         return
//     }
//     return "palindrome";
// }