let square = 121;
let check = Math.sqrt(square);
console.log(check);

let boolen = true;
    if(check != Math.floor(check)){
        boolen = false
    
    }
    console.log(boolen);
    

    for(let i=1; i<square ; i++){
        if(i*i === square){
            console.log("Print");
            return
        }
        else{
            console.log("Not print");
            
        }
    }