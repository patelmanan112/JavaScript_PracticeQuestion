function number(str){
    let isCheck = true;
    for(let i=0; i<str.length ; i++){
        if(str[i]>=0 && str[i]<9){
          isCheck = true
        }
        else{
            isCheck = false
              return isCheck
        }
    }
    return isCheck
}
console.log(number("87 hgvfc654 "));
