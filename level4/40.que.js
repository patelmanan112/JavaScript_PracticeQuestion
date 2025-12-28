let str = " M a n a n  P  a   t   e  l";
let put = ""
for(let i=0; i<str.length; i++){
    let rev = str.charCodeAt(i);
    if(rev == 32){
        continue;
    }
     put = put + String.fromCharCode(rev);
   
}
console.log(put);