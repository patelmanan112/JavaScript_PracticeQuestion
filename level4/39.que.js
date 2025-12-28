let str = "Manan";
let count =0;

for(let i=0; i<str.length; i++){
    let as = str.charCodeAt(i);
    if(as == 65 || as == 97){
        count++;
    }
}
console.log(count);