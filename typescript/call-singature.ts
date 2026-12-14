function greet(msg:string):void
{
    console.log("Hello, "+msg.toUpperCase()+"!!");
}
greet.description = "Greeter function accepts a string and prints it in uppercase";

type DescribableFunction = {
  description: string;
  (msg: string): void;
};
let fun: DescribableFunction = greet;