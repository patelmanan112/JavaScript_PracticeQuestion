

function checkLength(str) {
    let count = 0;
    for (let char in str) {
        count++;

    }
  return count>5? true : false
 
}
console.log(checkLength("Manan"));
