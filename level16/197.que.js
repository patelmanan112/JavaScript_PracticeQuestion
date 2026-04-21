function nonRepeating(str) {
    for (let i = 0; i < str.length; i++) {
        let isCheck = false
        for (let j = 0; j < str.length; j++) {
            if (i == j) {
                continue
            }
            else if (str[j] == str[i]) {
                isCheck = true;
                break
            }
        }
        if (!isCheck) {
            console.log(str[i]);
            return;
        }
    }
    console.log("Every element is repeating");
}
nonRepeating("swiss")