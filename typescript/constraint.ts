function maxLength<T extends {length:number}>(a: T, b: T): T {
    if(a.length >= b.length) {
        return a;
    } else {
        return b;
    }
}
console.log('Max Length:', maxLength<string>("hi", "World!"));
console.log('Max Length:', maxLength<number[]>([1,2,3], [1]));
//console.log('Max Length:', maxLength(1, 3));