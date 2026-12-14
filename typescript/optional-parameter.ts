function f(n?: number) {
  
  console.log(n!.toFixed(3)); // 1 argument
}
f(100);
//fn();

function fn(n: number = 10) {
  console.log('default fn',n.toFixed(3)); // 1 argument
}
fn();
fn(200);

function sayHello():void
{
  console.log("Hello");
}