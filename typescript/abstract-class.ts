abstract class Base {
  abstract getName(): string;
 
  printName() {
    console.log("Hello, " + this.getName());
  }
}
class Derived extends Base {
  getName() {
    return "world";
  }
}
 
 
const b = new Derived();
console.log('b ',b);

class Point1 {
  x = 0;
  y = 0;
}
 
class Point2 {
  x = 0;
  y = 0;
}
//Point1 != Point2 
// OK
const p: Point1 = new Point2();