function evenIndices(arr) {
let res = []
 arr.forEach((value, index) => {
        if (index % 2 == 0) {
            res.push(value);
        }
      
    })
    return res
}
console.log(evenIndices([10, 20, 30, 40, 50]));
