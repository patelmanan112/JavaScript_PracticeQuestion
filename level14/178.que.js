function firstChar(arr){
    let char = [];
    for(let value of arr){
        char.push(value[0]);
    }

    // let res = arr.map((value , index)=>{
    //     let digit = value;
    //     return digit[0]
    // })
    return char
}
console.log(firstChar(["apple", "banana", "cherry"]));
