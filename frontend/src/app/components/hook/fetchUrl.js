import {useEffect, useState} from "react";

export default function useFetchUrl(url)
{
    let [loading, setLoading] = useState(true);
    let [data,setData]=useState([]);
    useEffect(()=>{
        fetch(url)
            .then(res=>res.json())
            .then(data=>{
                setLoading(false);
                setData(data)
            });
    },[]);
    return [loading,data];
}