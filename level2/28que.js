let  a =10;
let f1 =0;
let f2 =1;
let f3;

for(let i=3; i<=a; i++){
    f3 = f1 + f2;
    console.log(f1,"+",f2, "=",f3);
    f1 =f2;
    f2 = f3;
    
}