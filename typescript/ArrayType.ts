let arr:number[] =[1,2,3,4];
let nums:Array<number> = [1,2,3,4];

let constants:ReadonlyArray<number>=[1,2,3];
//constants[0] = 100;
type Pair = [number,string];
let pair:Pair = [10,"Hello"];

console.log('pair[0] ',pair[0], ' pair[1] ',pair[1]);
//console.log('pair[2] ',pair[2])