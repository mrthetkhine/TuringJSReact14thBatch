import {useAppSelector} from "@/lib/hooks";
import {selectTodo} from "@/lib/features/todos/todoSlice";

export default function TodoCount(){
    const todos = useAppSelector(selectTodo);
    return (<div>
        <h3>Todo count {todos.length}</h3>
    </div>)
}