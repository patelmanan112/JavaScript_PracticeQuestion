// function removeDuplicate(arr){
//     let res = [];
//     for(let i=0; i<arr.length ; i++){
//       if(arr[i] != arr[i-1]){
//         res.push(arr[i]);
//       }
//     }
//     console.log(res);
    
// }
// removeDuplicate([1,1,2,2,3,4]);

var reverseBits = function(n) {
    let revnum =0;
    let temp = n;
    while(temp!=0){
        let upd = Math.floor(temp%2);
        revnum = revnum*10 + upd
        temp = Math.floor(temp/10);
    }
    console.log(revnum)
};
console.log(reverseBits(6))