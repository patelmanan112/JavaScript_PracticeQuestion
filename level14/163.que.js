function abs(arr){
    let newArr = []
    let manual = []
    for(let value of arr){
        newArr.push(Math.abs(value))
        
    }
    console.log(newArr);
    

    for(let value1 of arr){
        if(value1<0){
            value1 = -1*(value1);
            manual.push(value1);
        }
        else{
             manual.push(value1);
        }
    }
    console.log(manual);
    
}
console.log(abs([-1, 2, -3]));
