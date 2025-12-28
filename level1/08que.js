let num =15 ;
function check (num){
    if(num%3==0 && num%5==0){
        console.log("the number ", num, "is divisible by both 5 and 3")
    }
    else{
       console.log("the number ", num, "is not divisible by both 5 and 3")      
    }
}
check(num);