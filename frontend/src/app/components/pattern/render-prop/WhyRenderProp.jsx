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
function ListDemo({list})
{
    return (<div>
        {
            list.map((item, index) =><div key={index}>
                {item.title}
            </div>)
        }
    </div>);
}
function ListDemo2({list})
{
    return (<div>
        {
            list.map((item, index) =><h1 key={index}>
                {item.title}
            </h1>)
        }
    </div>);
}
export default function WhyRenderProp()
{
    return (<ListDemo2 list={initialState}/> );
}