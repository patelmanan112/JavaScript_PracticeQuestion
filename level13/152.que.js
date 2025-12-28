function countWhole(str){
    let count =0;
    for(let i=0; i<str.length ; i++){
       
      if((str[i]== 'e' || str[i] == 'E') && (str[i-1] == 'h' || str[i-1] == 'H') && (str[i-2] == 'T' || str[i-2] == 't' ) && (str[i+1] == " " || i == str.length -1 )){
            console.log(str[i+1]);
            
            count++;
        }
    }
    console.log(count);
    
}
countWhole(" the teh the ")