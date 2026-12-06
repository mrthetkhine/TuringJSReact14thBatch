import {useReducer} from "react";
import useCustomReducer from "@/app/components/hook/useCustomReducer";
/*
action = {
    type:'INC'
}
action ={
    type:"ADD_TODO",
    payload:{
        id:1,
        title:'Task'
     }
}
* */
/*
state = {
    count :0
}
* */


function counterReducer(oldState, action)
{
    switch(action.type){
        case "INC":
            return {
                count:oldState.count + 1,
            }
        case "DEC":
            return {
                count:oldState.count - 1,
            }
    }
}
const initialState={
    count:0,
}
export default function CounterWithReducer()
{
    //const [state, dispatch] = useReducer(counterReducer, initialState);
    const [state, dispatch] = useCustomReducer(counterReducer, initialState);
    const incHandler=()=>{
        dispatch({
            type:"INC",
        })
    }
    const decHandler=()=>{
        dispatch({
            type:"DEC",
        })
    }
    return (<div>
        Counter with reducer
        <h1>
            <button type={"button"} onClick={incHandler}>+</button>
            {state.count}
            <button type={"button"} onClick={decHandler}>-</button>
        </h1>
    </div>);
}