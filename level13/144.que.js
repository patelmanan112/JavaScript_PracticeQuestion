function countSpace(str){
    let count =0;

    for(let i=0; i<str.length; i++){
        let char = str.charCodeAt(i);
        if(char == 32){
            count++
        }
    }
    return count;
}
console.log(countSpace(" mana n Patel"));
