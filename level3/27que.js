var num =13;
var count =1;
for(let i=2; i<=num; i++){ // i =1   2 

    for(let j=2; j<i; j++){ // j =2 
        //  count =1;
        if(i%j==0){ // 2/1 
            count =0;
        }
    }
    
    if(count == 1){
        console.log(i +" :Prime number ");
    }
    else{
        console.log(i +" :Not a Prime number ");
        count =1;
     
    }
}