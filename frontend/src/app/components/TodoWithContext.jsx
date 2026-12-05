import {useContext, useReducer} from "react";
import {TodoEntry, TodoItem} from "@/app/components/StateList";
import {todoReducer} from "@/app/components/reducer/TodoWithReducer";
import {TodoContext} from "@/app/components/TodoContext";

function TodoWithReducer()
{
    const {todos,dispatch} = useContext(TodoContext);
    console.log('todos ',todos);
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
            todos.map(todo=><TodoItem key={todo.id}
                                            todo={todo}
                                            onUpdate={ updateHandler}
                                            onDelete={() => deleteHandler(todo)}/>)
        }
    </div>)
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
function TodoCounter()
{
    const {todos,dispatch} = useContext(TodoContext);
    return (<div>
        Todo Count {todos.length}
    </div>);
}
export default function TodoWithContext() {
    const [state, dispatch] = useReducer(todoReducer, initialState);

    return(<div>
        <TodoContext.Provider value={{
            todos:state.todos,
            dispatch:dispatch
        }}>
            <TodoCounter/>
            <TodoWithReducer />
        </TodoContext.Provider>


    </div>);
}