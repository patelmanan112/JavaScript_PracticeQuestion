function specialChar(str){
    let newStr = "";
    for(let i=0; i<str.length ; i++){
        if(str[i]== '!' || str[i] == '@' || str[i]== '#' || str[i]== '$' || str[i]== '%' || str[i]== '^' ||str[i]== '&' || str[i]== '*' ||str[i]== '(' ||str[i]== ')' ||str[i]== '_' ){
            continue;
        }
        newStr += str[i];
    }
    return newStr;
}
console.log(specialChar("ma@nan$"));
