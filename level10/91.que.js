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
console.log(obj);
