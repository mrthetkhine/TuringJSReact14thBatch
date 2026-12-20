interface StringArray {
  [index: number]: string;
}
let arr:StringArray = ['a','b','c']

interface Mappable {
  [index: string]: string;
}
let map :Mappable = {
  "key":"value1",
  "key2":"value2"
}