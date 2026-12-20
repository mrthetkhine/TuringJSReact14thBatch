class Box<T>
{
    data:T;
    constructor(data:T)
    {
        this.data= data;
    }
}
let box:Box<string>= new Box('hello');
console.log('box ',box);

class MyClass {
  name = "MyClass";
  getName = () => {
    return this.name;
  };
}
let obj =new MyClass();
console.log('obj.getName ',obj.getName());