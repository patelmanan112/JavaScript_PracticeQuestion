function firstword(str) {
     let newStr = "";
     let count = 0;
     for (let i = 0; i < str.length; i++) {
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

console.log(firstword("   Macna npatel"));


// for(let i=0; i<str.length; i++){
//      if(str[i-1] ==' ' && str[i] == )
// }