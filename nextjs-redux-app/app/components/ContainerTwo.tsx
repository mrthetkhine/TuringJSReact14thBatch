import {ReactElement} from "react";

interface ContainerProps {
    child:ReactElement
}
export default function ContainerTwo({child}:ContainerProps)
{
    return (<div>
        Container 2
        {child}
    </div>)
}