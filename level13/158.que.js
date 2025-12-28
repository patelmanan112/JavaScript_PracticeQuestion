function countWord(str){
    let max =0;
    let i=0;
    let j= str.length-1;
    let count =0;
    while(str[i]== " "){
        i++;
    }
    while(str[j]== " "){
        j--;
    }
      for(let k=i; k<=j ; k++){

      if(str[k] == " "){
         if(count>=5){
            max++;
         }
            count =0
            continue;
        }
        // else if((k = j) && (str[k] != " ")){
        //      if(count>=5){
        //         max++
        //      }
        // }
        count++;
    }
    if(count>=5){
        max++
    }
    return max
}
console.log(countWord("  Manan patel CodingGita Student "));
