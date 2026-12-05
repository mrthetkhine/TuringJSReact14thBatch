import {ThemeContext} from "@/app/ThemeContext";
import {useContext, useState} from "react";

function GrandChild()
{
    const themeContext = useContext(ThemeContext);
    return (<div style={themeContext}>
        GrandChild
    </div>)

}
function Child()
{
    return (<div>
        Child
        <GrandChild/>
    </div>)

}
function Parent()
{
    return (<div>
        Parent
        <Child/>
    </div>)

}
export default function ContextDemo()
{
    const [theme,setTheme] = useState({
        color:'blue',
    });
    const btnClickHandler = ()=>{
        setTheme({
            color:'red'
        })
    }
    return(<ThemeContext.Provider value={theme}>
        ContextDemo
        <button type={"button"} onClick={btnClickHandler}>Change</button>
        <Parent/>
    </ThemeContext.Provider>);
}