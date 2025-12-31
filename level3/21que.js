let num =Math.abs(-123422);
let temp =num;
let upd ;
let count =0;
while(temp!=0){
    temp = Math.floor(temp/10);
  
    count++;
}
console.log(count);