import {ReactNode} from "react";

interface ContainerProps {
    child:ReactNode
}
export default function Container({child}:ContainerProps)
{
    return (<div>
        Container
        {child}
    </div>)
}