function nTo1(num) {
    if (num <= 0) {
        return 0;
    }
    console.log(num);
    return nTo1(num - 1)
}
console.log(nTo1(10));
