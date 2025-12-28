// let arr = ["Manan" , "Maan" , "Daksh" , "Jonty"];
// let count =0;
// let res = [];
// let a = "Manan";

// for(let i=0; i<arr.length ; i++){
//     let count =0;
//     for(let j=0; j<arr[i].length ; j++){
//         count++
//     }
//     res.push(count);
// }
// console.log(res);



function length(str) {
    let count = 0;
    let i = 0;
    while (str[i]) {
        count++;
        i++
    }
    return count;
}
function main(arr = ["hello", "he", "str"]) {
    let n = length(arr);
    let res = [];
    for (let i = 0; i < n; i++) {
        res.push(length(arr[i]));
    }
    return res;
}
console.log(main())