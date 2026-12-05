import {useRef, useState} from "react";

export default function WhyRef() {
    let [count,setCount] = useState(0);

    let ref = useRef(0);
    console.log('render ',count);
    console.log('Ref is ',ref.current);
    const incHandler = () => {
        //console.log('inc handler ',count);
        setCount(count+1);

    }
    const decHandler = () => {
        //console.log('de handler ',count);
        setCount(count -1);

    }
    const updateHandler = ()=>{
        ref.current++;
    }
    return (<div>
        <button onClick={incHandler}>+</button>
        <h3>{count}</h3>
        <button onClick={decHandler}>-</button>

        <button onClick={updateHandler}>
            Update C
        </button>
    </div>)
}