import {useEffect, useState} from "react";
import useFetchUrl from "@/app/components/hook/fetchUrl";

export default function FetchUser()
{
    let [loading, data] = useFetchUrl('https://jsonplaceholder.typicode.com/users');
    return(<div>
        {
            loading && <h1>Loading ...</h1>
        }
        {
            data.map(td=><div key={td.id}>
                {td.name}
            </div>)
        }
    </div>);
}