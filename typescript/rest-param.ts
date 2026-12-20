function sum(...nums:number[])
{
    let total = 0;
    for(let n of nums)
    {
        total += n;
    }
    return total;
}
console.log('sum ',sum(1));
console.log('sum ',sum(1,2,3));
let arr = [1,2,3,4];
console.log('sum ',sum(...arr));

interface Point{
    x:number;
    y:number;
}
function printCoord({x,y}:Point)
{
    console.log('x ',x,' y ',y);
}
printCoord({
    x:10,
    y:20
})