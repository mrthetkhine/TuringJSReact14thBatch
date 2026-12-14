function greet(name: string) 
{
  console.log("Hello, " + name.toUpperCase() + "!!");
}
greet("Alice");

function add(a: number, b: number): number
{
  return a + b;
}
let sum = add(5, 10);
console.log("Sum:", sum);

const names = ["Alice", "Bob", "Eve"];
 
// Contextual typing for function - parameter s inferred to have type string
names.forEach(function (s) {
  console.log(s.toUpperCase());
});
 