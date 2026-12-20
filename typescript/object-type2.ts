let obj:object = { name: "Alice", age: 30 };
console.log("Obj ",obj);

obj = { name: "Bob", age: 25, city: "New York" };
console.log("Obj ",obj);

let obj1:any = { name: "Charlie", age: 35 };
console.log("Obj1 ",obj1.name);

let data:unknown ="Hello";
data = { name: "Bob", age: 25, city: "New York" };
console.log('data ',data);

//console.log('data.name ',data.name);
data = function()
{
    console.log('Hi');
}