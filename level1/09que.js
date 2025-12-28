let num =2100;
function check (num){

    if(num%100==0){
        if(num%400==0){
        console.log("the year ", num, "is a leap year ");
        }
        else{
             console.log("the year ", num, "is not a leap year ");
        }
    }
    else if(num%4==0){
       console.log("the year ", num, "is a leap year ");   
    }
    else{
         console.log("the year ", num, "is not a leap year ");      
    }
}
check(num);