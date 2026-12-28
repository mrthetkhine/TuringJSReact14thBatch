import {useState} from "react";
import {useAppDispatch} from "@/lib/hooks";
import {addTodo} from "@/lib/features/todos/todoSlice";

let id = 4;
function nextId()
{
    return id++;
}
export default function TodoEntry()
{
    const dispatch = useAppDispatch();
    const [title, setTitle] = useState('');
    const btnAddHandler = ()=>{
        console.log('Add todo ',title);
        let action =addTodo({
            id:nextId(),
            title,
            completed: false
        });
        console.log('action ',action);
        dispatch(action);
        setTitle('');
    };
    return (<div>
        <input type={"text"} value={title} onChange={(e) => setTitle(e.target.value)}/>
        <button type={"button"} onClick={btnAddHandler}>Add</button>
    </div>)
}