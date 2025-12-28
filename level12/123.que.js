function min(num1 , num2 , num3){
    if(num1 > num2 && num2>num3 || num2>num1 && num1>num3){
        return num3
    }
    else if(num1 > num3 && num3>num2 || num3>num1 && num1>num2){
        return num2
    }
    else{
        return num1
    }
}
console.log(min(-300,-20,-100));
