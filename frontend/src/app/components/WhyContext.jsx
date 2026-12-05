function GrandChild({message})
{
    return(<div>
        GrandChild {message}
    </div>);
}
function Child({message})
{
    return(<div>
        Child
        <GrandChild message={message}/>
    </div>);

}
function Parent({message})
{
    return<div>
        Parent
        <Child message={message}/>
    </div>
}
export default function WhyContext()
{
    let message = "Hello";
    return(<div>
        <Parent message={message}/>
    </div>)
}