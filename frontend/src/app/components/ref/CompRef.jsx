import {useRef} from "react";

function MyInput({ ref }) {
    return <input ref={ref} />;
}
export default function CompRef() {
    const inputRef = useRef(null);
    function handleClick() {
        inputRef.current.focus();
    }

    return (<div>
        <MyInput ref={inputRef} />
        <button onClick={handleClick}>
            Focus the input
        </button>
    </div>)
}