// function sign(num){
//     if(num>0){
//         return "positive"
//     }
//     else if(num<0){
//         return "Negative"
//     }
//     else{
//         return "Zero"
//     }
// }

// console.log(sign(-3));


function abubhavSir(num){
    let num1 = Math.abs(num);
    if(num ===0){
         return "Zero"
        
    }
    else if(num1 !==num){
        return "Negative"
    }
    else{
       return "Positive"
    }
}
console.log(abubhavSir(-10));
