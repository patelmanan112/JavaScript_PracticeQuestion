let a = 2;
function check(a, count){
    for(let i=2; i<a; i++){
        if(a%i==0){
            count =1;
       
        
        }

    }
       if(count==1){
             console.log(" Not a Prime number");
        }
           else{
            console.log("Prime Number");
        
        }
}
check(a , 0);


