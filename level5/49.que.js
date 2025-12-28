let str = "man112 m2dfweef";
let newStr = "";
for(let i=0; i<str.length ; i++){
      let newd = str.charCodeAt(i);
    // console.log(newd)
    if(str[i] !== " "){
    if(str[i]>=0 && str[i]<=9){
        continue;
    }
}
  
    newStr += str[i];
    // console.log(newStr)
}
console.log(newStr);
let newObj = "";
let obj = {'1':1, '2':1, '3':1, '4':1, '5':1, '6':1, '7':1, '8':1, '9':1};

for(let i=0; i<str.length ; i++){
    if(obj[str[i]]){
        continue;
    }
    newObj += str[i];
}
console.log(newObj);