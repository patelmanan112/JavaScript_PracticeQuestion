let  a =5;
let b=9;
let max =1;
for(let i=1; i<=b; i++){
    if(a%i==0 && b%i==0){
    //  console.log("Hello")
        if(i>max){
            max =i;
        }
    }
}
console.log(max);

 // new method anubhav sir 
// let n=prompt();
// let m =prompt();

// for(let i=  Math.min(n,m); i>=1; i--){
//     if(n%i==0 && m%i==0){
//         console.log(i);
//         break;
//     }
// }