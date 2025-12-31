let num =Math.abs(-100);
let temp =num;
let upd ;
let count =0;
while(temp!=0){
    upd = temp%10;
      count = count*10+ upd;
    temp = Math.floor(temp/10);
    // console.log(temp);
  
}
console.log(count);