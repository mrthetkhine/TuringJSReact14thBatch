import {useReducer, useState} from "react";
import {TodoEntry} from "@/app/components/StateList";
import useCustomReducer from "@/app/components/hook/useCustomReducer";


export function todoReducer(state,action)
{
    switch(action.type)
    {
        case 'ADD_TODO':
            return{
                todos:[...state.todos,action.payload]
            }
        case 'DELETE_TODO':
            return {
                todos:state.todos.filter(td=>td.id !== action.payload.id)
            }
        case 'UPDATE_TODO':
            return {
                todos:state.todos.map(td=>td.id == action.payload.id?action.payload:td)
            }
    }
}
const initialState = {
    todos:[
        {
            id:1,
            title:'Todo 1'
        },
        {
            id:2,
            title:'Todo 2'
        },
        {
            id:3,
            title:'Todo 3'
        },
    ]
}
let id = 4;
function nextId()
{
    return id++;
}

function TodoItem({todo,onUpdate,onDelete}) {
    const [isEditing,setEditing]=useState(false);

    const [todoText,setTodoText] = useState(todo.title);
    const onChangeHandler = (e)=>{
        setTodoText(e.target.value);
    }
    const onDoubleClickHandler =(e)=>{
        console.log('Double click ',e);
        setEditing(true);
    }
    const handleKeyDown = (event) => {
        if (event.key === 'Enter') {
            setEditing(false);
            const updateTodo = {
                ...todo,
                title:todoText
            }
            console.log('UpdatedTodo ',updateTodo);
            onUpdate(updateTodo)
        }
    };
    return <div>
        {
            !isEditing && <span onDoubleClick={onDoubleClickHandler}>
                {
                    todoText
                }
            </span>

        }
        {
            isEditing && <input type={"text"}
                                value={todoText}
                                onChange={onChangeHandler}
                                onKeyDown={handleKeyDown}/>
        }
        &nbsp;
        {/*<button type={"button"} onClick={onUpdate}>Update</button>*/}
        &nbsp;
        <button type={"button"} onClick={onDelete}>Delete</button>
    </div>;
}
export default function TodoWithReducer()
{
    //const [state, dispatch] = useReducer(todoReducer, initialState);
    const [state, dispatch] = useCustomReducer(todoReducer, initialState);
    console.log('state ',state);
    const updateHandler = (todo)=>{
        console.log('onUpdate ',todo);
        dispatch({
            type:'UPDATE_TODO',
            payload:todo
        })
    }
    const deleteHandler = (todo)=>{
        dispatch({
            type:'DELETE_TODO',
            payload:todo
        })
    }
    const onAddTodo = (newTitle)=>{
        let id = nextId();
        let newTodo = {
            id,
            title: newTitle,
        }
        dispatch({
            type:'ADD_TODO',
            payload:newTodo
        })

    }
    return(<div>
        <TodoEntry onAddTodo={onAddTodo}/>
        {
            state.todos.map(todo=><TodoItem key={todo.id}
                                            todo={todo}
                                            onUpdate={ updateHandler}
                                            onDelete={() => deleteHandler(todo)}/>)
        }
    </div>)
}