let str = "t2fds 124323";
let count = 0;

for (let i = 0; i < str.length; i++) {
        if (str[i] != " ") {
            let check = Number(str[i]);
            if (check>=0 && check<=9) {
                count++;
            }
        
    }
}
console.log(count)