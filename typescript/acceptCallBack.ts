function accept(fn:()=>void)
{
    console.log('Inside accept');
    fn();
}
function hi()
{
    console.log("Hi");
}
function hello()
{
    console.log("Hello");
}
function add(a:number,b:number):number
{
    return a+b;
}
accept(hi);
accept(hello);
//accept(add);

type GreetFunction = (a: string) => void;
function greeter(fn: GreetFunction) {
  console.log("Inside greeter");
  fn("Hello, World");
}
function greet(name: string) {
  console.log("Hello, " + name.toUpperCase() + "!!");
}
greeter(greet);