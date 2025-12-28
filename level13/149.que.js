function lastWord(str){
    let res = '';
    for(let i =0; i<str.length; i++){
        if(str[i] == ' ' ){
            res += str[i];
        }
    }
}
lastWord("Manan Patel")



function firstword(str) {
     let newStr = "";
     let count = 0;
     for (let i = str.length -1; i>=0; i--) {
          if (str[i] == ' ') {
               if (count > 0) {
                    return newStr
               }
               continue;
          }
          else if (str[i] != ' ') {
               newStr += str[i]
               count++;
          }
     }
}

 let result = firstword("   Macna npatel");
 let lays = ""
 for(let i=result.length -1 ; i>=0;i--){
    lays += result[i]
 }
 console.log(lays);
 