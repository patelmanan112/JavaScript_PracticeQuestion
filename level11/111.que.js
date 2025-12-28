function longerString(str1 , str2){
    let count =0;
    let count1 = 0;
    for(let char of str1){
        count++;
    }
    for(let char of str2 ){
        count1++
    }
    if(count1> count){
        return str2;
    }
    else if(count===count1){
        return `${str1} , ${str2}`
    }
    else{
        return str1;
    }
}
console.log(longerString("Manan" , "Madan"));
