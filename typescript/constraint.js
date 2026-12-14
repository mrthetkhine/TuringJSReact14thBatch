function maxLength(a, b) {
    if (a.length >= b.length) {
        return a;
    }
    else {
        return b;
    }
}
console.log('Max Length:', maxLength("hi", "World!"));
console.log('Max Length:', maxLength([1, 2, 3], [1]));
console.log('Max Length:', maxLength(1, 3));
