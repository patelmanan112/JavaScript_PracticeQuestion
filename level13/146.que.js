function countSpace(str){
    let count =0;
    let newstr = ""
    for(let i=0; i<str.length; i++){
        let char = str[i];
        if(char == '?'){
            char = '!'
        }
        newstr +=   char
    }
    return newstr;
}
console.log(countSpace("??????!!!!"));