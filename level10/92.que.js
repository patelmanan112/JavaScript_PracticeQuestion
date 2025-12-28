let arr = [2,3,3,3,4];
// let count = 0;
let obj = {};
// let arr1 = [];
for(let i=0; i<arr.length ; i++){
        let num = arr[i];
        if(obj[num] === undefined){
            obj[num] = 1;
        }
        else{
            obj[num]++;
        }
}
// console.log(obj);

  let max ;
  let maxFrequency=0;
for(let index in obj){
     console.log(index);
  if(obj[index]>maxFrequency){
    max = index;
   
        // console.log(obj[index]);
    maxFrequency = obj[index]
  }
}
// console.log(max);
