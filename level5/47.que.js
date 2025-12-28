let str = "HeLlo 42";
let count =0;

for(let i=0; i<str.length ; i++){
    let asci = str.charCodeAt(i);
    if(asci >=97 && asci<=122){
     count++;
    }
}
console.log(count)

let count3 = 0;
for (let i = 0; i < str.length; i++) {
    let check = str[i].toLowerCase()
    
    if (check == str[i]) {
       count3++;
    }
}
console.log(count3);