import {useReducer, useState} from "react";

interface State {
    count: number
};
type CounterActionType = "INC"|"DEC";
type CounterAction = {
    type: CounterActionType
}
let initState:State = {
    count: 0,
}
function counterReducer(state:State,action:CounterAction):State{
    switch (action.type) {
        case "INC":
            return {
                count:state.count+1
            };
        case "DEC":
            return {
                count:state.count-1
            }
    }
}
export default function StateDemo()
{
    //const [counter, setCounter] = useState<number>(0);
    const [state,dispatch] = useReducer(counterReducer, initState);
    const incHandler = ()=>{
        //setCounter(counter+1);
        dispatch({
            type: "INC",
        })
    }
    return(<div>

        Counter {state.count}
        <button onClick={incHandler}>Increment</button>
    </div>);
}