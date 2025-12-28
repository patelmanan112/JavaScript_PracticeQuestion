function duplicate(arr){
    let obj ={};
    for(let value of arr){
        if(obj[value]){
               return true
        }
        else{
            obj[value] =1;
        }
        
    }
    console.log(obj);
  return false
    
}
console.log(duplicate([1, 2, 2, 13]));


// ===================================================== m2 ============================================================================//
// let arr = [1, 2, 21, 13];
// let sorting = arr.sort((a,b)=>
//    a-b
// )
// for(let value of arr){

// }
