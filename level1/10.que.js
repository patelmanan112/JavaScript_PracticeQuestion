let num =16 ;
function check (num){
    if(num>=10 && num<=50){
        console.log("the number is in range  ");
    }
    else{
       console.log("the number is  not in range  ");   
    }
}
check(1);

switch(true){
    case(num>=10 && num<50): console.log("the number is in range  ");
    break;
    default:console.log("the number is  not in range  ");   
}