const list =  [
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
function ListDemo({list,render})
{
    return (<div>
        {
            list.map((item, index) =>render(item,index))
        }
    </div>);
}
export default function RenderProp()
{
    function render(item,index)
    {
        return (<h1 key={index}>{item.title}</h1>);
    }
    return(<div>
        {/*<ListDemo list={list} render={render}/>*/}
        <ListDemo list={list} render={(item,index)=>{
            return (<h3 key={index}>
                {item.title}
            </h3>);
        }}/>
    </div>);
}