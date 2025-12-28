
function check(a){
    if(a%2==0){
        console.log("EVEN");
    }
    else{
        console.log("ODD");  
        }
}
let a =12;
check(a);

let n1 =12;
let n2 =30;
function greater(n1l,n2){
    console.log(n1>n2? n1:n2, "is Greater");
}
greater(n1,n2);

let m1 =2;
let m2 =34;
let m3 =12;
function greatest(m1,m2,m3){
    console.log(Math.max(m1,m2,m3))
    if(m1>m2 && m1>m3){
        console.log(m1);
        
    }
    else if(m2>m1 && m2>m3){
          console.log(m2);
    }
    else{
          console.log(m3);
    }
}
greatest(m1,m2,m3);

let po =12;
let neg =-12;
let ze =0;
function posNeg(po, neg, ze){
    if(po>0){
        console.log(po, "POSITIVE");
    }
     if(ze==0){
        console.log(ze, "ZERO");
    }
    if(neg<0){
        console.log(neg,"Negative");
    }
}
posNeg(po, neg, ze);

let age =42;
function agePredictor(age){
    if(age<=8){
        console.log("Age");
    }
    else if(age<=15){
        console.log("Teenager");
    }
    else{
        console.log("Adult");
    }
}
agePredictor(age);

let grade =8;
function GradeCal(grade){
    if(grade>90){
        console.log("A");
    }
   else if(grade>80 && grade<89){
        console.log("B");
    }
    
      else if(grade>70 && grade<79){
        console.log("C");
    }
    
      else if(grade>60 && grade<69){
        console.log("D");
    }
      else if(grade>50 && grade<59){
        console.log("E");
    }else{
        console.log("Fail");
    }
    
}
GradeCal(grade);




//  grade calculator through switch case 

// let num = 52;
// switch(true){
//     case (num>90): console.log("A");
//     break;
//     case (num>80  && num<89):  console.log("B");
//     break;
//     case (num>70  && num<79): console.log("C");
//     break;
//     case (num>60  && num<69): console.log("D");
//     break;
//     case (num>50  && num<59): console.log("E");
//     break;
//     case ( num<49): console.log("FAIL");
//     break;
// }