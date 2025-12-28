let obj = {apple: 50, banana: 20, mango: 30};

let sum =0;
for(let char in obj){
    sum+= obj[char];
    console.log(char);
}
console.log(sum);
