function middleChar(str) {
    let i;
    if ((str.length) % 2 != 0) {
        let j = Math.floor((str.length - 1) / 2);
        return str[j]
    }
    else if ((str.length)%2==0){
        i = Math.floor((str.length - 1) / 2);
        console.log(str[i]);
        console.log(str[i+1]);
    }
}
middleChar("trya")
