function anagramCheck(str1 , str2){
    let count =0;
    let obj = {}
    for(let i=0; i<str1.length ; i++){
        for(let j=i; j<str2.length; j++){
            if(str1[i] === str2[j]){
                console.log(str1[i]);
                count++;
                  console.log(count);
            }
        }
    }
    return Math.min(str1.length , str2.length) == count;
}
console.log(anagramCheck("mz an an" , "mazn an"));
