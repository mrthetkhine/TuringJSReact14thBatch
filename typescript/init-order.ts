class Base {
  name = "base";
  constructor() {
    console.log("My name is " + this.name);
  }
  show()
  {
    console.log('Name ',this.name);
  }
}
 
class Derived extends Base {
  name = "derived";
  show2()
  {
    console.log('Name ',this.name);
  }
}
 
// Prints "base", not "derived"
const d = new Derived();
console.log('d.name ',d.name)
d.show();
d.show2();