let arr = [1, 2, 4, 4, 5, 7];
// let arrNew = [];

// for(let i=0; i<arr.length ; i++){
//     let check = true;
//     for(let j=0; j<arrNew.length ; j++){
//         if(arr[i] == arrNew[j]){
//             check = false;
//             break
//         }
//     }
//     if(check == true){
//         arrNew.push(arr[i]);
//     }
// }
// console.log(arrNew);

// // New Method 

// let res = new Set(arr);
// console.log(res);
// console.log([...res]);


// Method -> Object  

// let obj = {};

// for(let i=0; i<arr.length ; i++){

// }

let obj = {};
let newARR = [];

for (let i = 0; i < arr.length; i++) {
    obj[arr[i]] = arr[i];
}
let maxSoch = Object.keys(obj);
console.log(maxSoch);

// for (let key in obj) {
//     newARR.push(obj[key]);  
// }
// console.log(obj);   
// console.log(newARR);   

for (let i = 0; i < arr.length; i++) {
    if (obj[arr[i]]) {
        obj[arr[i]]++
    }
    else {
        obj[arr[i]] = 1;
    }
}
for (let char in obj) {
    res.push(Number(char));
}
console.log(res)