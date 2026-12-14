function firstElement(arr: any[]) {
  return arr[0];
}
//console.log(firstElement([1, '2', 3]).toUpperCase()); // No error, but runtime error
function firstElement2<T>(arr: T[]) {
  return arr[0];
}
console.log(firstElement2(['apple', '2', '3']).toUpperCase()); // Error: Property 'toUpperCase' does not exist on type 'string | number'.
console.log(firstElement2([1, 2,3]).toFixed(2)); 