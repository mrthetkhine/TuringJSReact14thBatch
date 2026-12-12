import {useEffect} from "react";

export default function withLogger(Component)
{
    return function LoggerComponent(props)
    {
        useEffect(()=>{
            console.log('Component rendered ',Component.name);
        },[]);
        return (<Component {...props} />);
    }
}