function lastChar(str){
    let count =0;
    for(let char of str){
        count++;
    }
    return str[count-1];
}

console.log(lastChar("Manan"));
