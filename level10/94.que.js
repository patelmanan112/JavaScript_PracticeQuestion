let arr = [{name : "A" , marks : 50}, {name:"B" , marks : 80}, {name: "C" , marks: 70}];
let name1 =[]
let maxMarks = arr[0];

for(let obj of arr){
    console.log(obj);
    if(obj.marks > maxMarks){
        name1 = obj
       maxMarks = obj.marks;
    }
}
console.log(name1);
