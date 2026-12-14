type Box<T> = {
    value: T;
}
let strBox :Box<string> = { value: "Hello World" };
let numBox :Box<number> = { value: 100 };

console.log(strBox.value.toUpperCase());