import { useRef } from 'react';
import useCustomRef from "@/app/components/hook/useCustomRef";

export default function FocusInput() {
    const inputRef = useCustomRef(null);

    function handleClick() {
        inputRef.current.focus();
    }

    return (
        <>
            <input ref={inputRef} />
            <button onClick={handleClick}>
                Focus the input
            </button>
        </>
    );
}
