type Box = {
    value: string;
}
let box: Box = { value: "Hello World" };

type BoxNumber = {
    value: number;
}
let box2: BoxNumber = { value: 100 };

type AnyBox = {
    value:any;
}
let box3: AnyBox = { value: "Hello" };
let box4: AnyBox = { value: 100 };
console.log(box4.value.toUpperCase());