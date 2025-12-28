let arr = [[1,2,3], [4,5,6]];
let res = []
for(let i=0; i<arr.length; i++){
    let result = 0
    for(let j=0; j<arr[i].length; j++){
        result = result + arr[i][j];
    }
   
    res.push(result)
}
 console.log(res);