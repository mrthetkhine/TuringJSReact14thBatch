import {useEffect, useState} from "react";

function Timer()
{
    const [date,setDate] = useState(new Date());

    useEffect(()=>{
        let timer = setInterval(()=>{
            console.log('timer');
            setDate(new Date());
        },1000);
        return ()=>{
            console.log('destroy timer');
            clearInterval(timer);
        }
    },[])
    return (<div>
        {date.toLocaleTimeString()}
    </div>)
}
export default function CleanUp()
{
    const [showB, setShowB] = useState(true);
   return(<div>


           {showB && <Timer />}
           <label>
               <input
                   type="checkbox"
                   checked={showB}
                   onChange={e => {
                       setShowB(e.target.checked)
                   }}
               />
               Render the timer
           </label>

   </div>);
}