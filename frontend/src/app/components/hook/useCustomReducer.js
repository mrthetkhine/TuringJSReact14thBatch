//[state,dispatch]
import {useState} from "react";

export default function useCustomReducer(reducer, initialState)
{
    let [state,setState] = useState(initialState);
    function dispatch(payload)
    {
        let newState = reducer(state, payload);
        setState(newState);
    }

    return [state, dispatch];
}