type TwoD = {
    x:number
    y:number
}

interface Dimension {
    x:number
    y:number
}
interface Dimension{
    z:number
}
interface FourthDimension extends Dimension{
    t:number
}
type ThreeD = TwoD & {
    z:number
}
let data:ThreeD = {x:10,y:20,z:30}