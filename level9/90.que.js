let arr = ["Manan" , "Maa3234n" , "Daksh" , "Jonty"];
let count =0;
let res = [];
let a = "Manan";
let store ;
for(let i=0; i<arr.length ; i++){
    let count =0;
    for(let j=0; j<arr[i].length ; j++){
        count++
    }
    res.push(count);
}
console.log(res);
let max = res[0]
for(var j=0; j<res; j++){
    if(res[j]>max){
        max = res[j];
        store = j
    }
}
console.log(arr[store]);
