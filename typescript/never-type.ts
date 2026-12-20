function fail(msg: string): never {
  throw new Error(msg);
}
//let result = fail('Hello');

function greet(msg:string)
{
    console.log('Greet ',msg);
}
let fun:Function = greet;
fun('Hello');

function hi()
{
    console.log('hi');
}
fun = hi;
fun();