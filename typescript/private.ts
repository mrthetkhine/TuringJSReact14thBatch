class Base {
  private x = 0;
   #y = 10;
}
const b = new Base();
//console.log('b.x ',b.x);
let data = b as any;
console.log('data.x ',data.x);
console.log('data.[y] ',data['#y']);

class MyClass {
  static x = 0;
  static printX() {
    console.log(MyClass.x);
  }
  static{
    console.log('Static block 1');
  }
  static{
    console.log('Static block 2');
  }
}
console.log(MyClass.x);
MyClass.printX();

