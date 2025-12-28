let str = "MAnan";
let count =0;
let put = "";
for(let i=0; i<str.length; i++){
    let as = str.charCodeAt(i);
    if( as == 97){
        as = 101;
    }
   else if(as == 65 ){
        as = 69;
    }
    put += String.fromCharCode(as);
}
console.log(put);


