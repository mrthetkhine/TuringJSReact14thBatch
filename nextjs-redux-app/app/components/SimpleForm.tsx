import {ChangeEvent, ChangeEventHandler, useState} from "react";

export default function SimpleForm()
{
    const [name, setName] = useState("");
    console.log('Name ', name);
    function handleChange(e: ChangeEvent<HTMLInputElement>) {
        setName(e.currentTarget.value);
    }
    return(<div>
        <form>
            <label>Name:</label>
            <input type="text" value={name} onChange={handleChange}/>
        </form>
    </div>)
}