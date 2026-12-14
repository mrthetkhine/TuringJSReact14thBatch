class Human {
    constructor(public name: string) {}
}
class Teacher extends Human {
    constructor(name: string) {
        super(name);
    }
}
type SomeConstructor = {
  new (s: string): Human;
};
function fn(ctor: SomeConstructor) {
  return new ctor("hello");
}
let obj = fn(Teacher);
console.log("Obj ",obj);

let obj1 = fn(Human);
console.log("Obj1 ",obj1);