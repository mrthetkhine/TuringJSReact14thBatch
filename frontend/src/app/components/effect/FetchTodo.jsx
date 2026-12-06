import {useEffect, useRef, useState} from "react";
import useFetchUrl from "@/app/components/hook/fetchUrl";

export default function FetchTodo(){
    let [loading,data]= useFetchUrl('https://jsonplaceholder.typicode.com/todos');
    return(<div>
        {
            loading && <h1>Loading ...</h1>
        }
        {
            data.map(td=><div key={td.id}>
                {td.title}
            </div>)
        }
    </div>);
}