import {useState} from "react";

const initialState =  [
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
let id = 4;
function nextId()
{
    return id++;
}

export function TodoItem({todo,onUpdate,onDelete}) {
    return <div>
        {
            todo.title

        }
        &nbsp;
        <button type={"button"} onClick={onUpdate}>Update</button>
        &nbsp;
        <button type={"button"} onClick={onDelete}>Delete</button>
    </div>;
}

export function TodoEntry({onAddTodo}) {
    let [newTitle,setNewTitle] = useState('');

    console.log('new title ',newTitle);
    const onChangeHandler = (e)=>{
        setNewTitle(e.target.value);
    }
    const onAddHandler = (e)=>{
        onAddTodo(newTitle);
        setNewTitle('');
    }
    return <>
        <input type={"text"} value={newTitle} onChange={onChangeHandler}/>
        <button type={"button"} onClick={onAddHandler}>Add</button>
    </>;
}

export default function StateList()
{
    let [todos,setTodos]= useState(initialState);

    const updateHandler = (todo)=>{
        todo.title = 'Update '+todo.title;
        setTodos(todos.map(td=>td.id==todo.id?todo:td));
    }
    const deleteHandler = (todo)=>{
        setTodos(todos.filter(td=>td.id!=todo.id));
    }
    const onAddTodo = (newTitle)=>{
        let id = nextId();
        let newTodo = {
            id,
            title: newTitle,
        }
        //todos.push(newTodo);
        setTodos([...todos,newTodo]);

    }
    return(<div>
        <TodoEntry
                   onAddTodo={onAddTodo}/>
        {
            todos.map(todo => <TodoItem key={todo.id}
                                        todo={todo}
                                        onUpdate={() => updateHandler(todo)}
                                        onDelete={() => deleteHandler(todo)}/>)
        }
    </div>)

}