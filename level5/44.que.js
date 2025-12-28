let str = "123";
let str1 = "123";
let isCheck = true;
if(str.length === str1.length){
    for(let i=0; i<str.length; i++){
        if(str[i] === str1[i]){
          isCheck = true;
        }
        else{
            isCheck = false;
            break;
        }
    }
}
else{
    isCheck = false;
    console.log("String length is not equal or it does not have same data type");
}
console.log(isCheck);