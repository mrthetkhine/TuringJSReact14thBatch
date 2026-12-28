import {useAppDispatch, useAppSelector} from "@/lib/hooks";
import {deleteTodo, loadAllTodo, selectTodo, Todo, updateTodo} from "@/lib/features/todos/todoSlice";
import {useEffect} from "react";

export default function TodoWithRedux()
{
    const dispatch = useAppDispatch();
    const todos = useAppSelector(selectTodo);

    useEffect(() => {
        dispatch(loadAllTodo());
    },[]);

    const deleteHandler = (todo:Todo)=>{
        dispatch(deleteTodo(todo));
    }
    const updateHandler = (todo:Todo)=>{
        dispatch(updateTodo({
            ...todo,
            title:'Update '+todo.title
        }));
    }
    return (<div>

        {
            todos.map(td=><div key={td.id}>
                {td.title}
                <button type={"button"} onClick={()=>deleteHandler(td)}>
                    Delete
                </button>
                &nbsp;
                <button type={"button"} onClick={()=>updateHandler(td)}>
                    Update
                </button>
            </div>)
        }
    </div>)
}