function doSomething(x: string | null) {
  //console.log("Inside doSomething ",x.toUpperCase);
  if (x === null) {
    // do nothing
  } else {
    console.log("Hello, " + x.toUpperCase());
  }
}
doSomething("Alice");
function liveDangerously(x?: number | null) {
  // No error
  console.log(x!.toFixed());
}
liveDangerously(10);