import {useEffect, useRef, useState} from "react";

export default function FetchTodo(){
    let [todos,setTodos]=useState([]);
    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/todos')
            .then(res=>res.json())
            .then(data=>{setTodos(data)});
    },[]);
    return(<div>
        {
            todos.map(td=><div key={td.id}>
                {td.title}
            </div>)
        }
    </div>);
}