import {useState} from "react";

export default function useCustomRef(value)
{
    let [state]=useState({
        current:value
    });
    return state;
}