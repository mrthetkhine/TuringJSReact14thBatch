"use client";
import {
    useDeleteTodoMutation,
    useGetAllTodosQuery,
    useSaveTodoMutation,
    useUpdateTodoMutation
} from "@/lib/features/todos/todoApiSlice";

import {useState} from "react";
import {Todo} from "@/lib/features/todos/todoSlice";


function TodoEntry()
{
    const [saveTodo, result] = useSaveTodoMutation();
    const [title, setTitle] = useState('');

    const btnAddHandler = ()=>{
        console.log('Add todo ',title);

        saveTodo({
            title: title,
            completed:false
        })
        setTitle('');
    };
    return (<div>
        <input type={"text"} value={title} onChange={(e) => setTitle(e.target.value)}/>
        <button type={"button"} onClick={btnAddHandler}>Add</button>
    </div>)
}
export default function TodoPage()
{
    const { data, isError, isLoading, isSuccess } = useGetAllTodosQuery(undefined);
    const [deleteTodo, result] = useDeleteTodoMutation();
    const [updateTodo,updateTodoResult] = useUpdateTodoMutation();
    const btnDeleteHandler = (todo:Todo)=>{
        console.log('btn Delete ');
        deleteTodo(todo['_id'] as string);
    }
    const btnUpdateHandler=(todo:Todo)=>{
        console.log('btn Update ',todo);
        updateTodo({
            ...todo,
            title:'Update '+todo.title
        })
    }
    return(<div>
        Todo Page
        <TodoEntry/>
        {
            isLoading && <h1>Loading </h1>
        }
        {
            isError && <h1>Error</h1>
        }
        {
            data && data.map(todo=><div key={todo._id}>
                {
                    todo.title

                }
                &nbsp;
                <button type="button" onClick={()=>btnUpdateHandler(todo)}>Update</button>
                &nbsp;
                <button type="button" onClick={()=>btnDeleteHandler(todo)}>Delete</button>
            </div>)
        }
    </div>);
}