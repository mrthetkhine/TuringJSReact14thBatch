import './FilterableProductTable.css';
import {useState} from "react";
const initialState = [
    { category: "Fruits", price: "$1", stocked: true, name: "Apple" },
    { category: "Fruits", price: "$1", stocked: true, name: "Dragonfruit" },
    { category: "Fruits", price: "$2", stocked: false, name: "Passionfruit" },
    { category: "Vegetables", price: "$2", stocked: true, name: "Spinach" },
    { category: "Vegetables", price: "$4", stocked: false, name: "Pumpkin" },
    { category: "Vegetables", price: "$1", stocked: true, name: "Peas" }
]
function groupItemByCategory(items) {
    let group = {};
    for(const item of items)
    {
        if(!group[item.category]){
            group[item.category] = [item];
        }
        else
        {
            group[item.category].push(item);
        }
    }
    return group;
}
function FilterableProductTable()
{
    const [items,setItems] = useState(initialState);
    const onUpdate =(config)=>{
        console.log('Config ',config);
        let filterItem = initialState;
        if(config.show){
            filterItem = filterItem.filter(it=>it.stocked);
        }
        if(config.filter){
            filterItem = filterItem.filter(it=>it.name.toLowerCase().includes(config.filter.toLowerCase()));
        }
        setItems(filterItem);
    }
    return (<div>
        <SearchBar onUpdate={onUpdate}/>
        <ProductTable items={items}/>
    </div>)
}
function SearchBar({onUpdate})
{
    const [filter,setFilter]=useState('');
    const [show, setShow]=useState(false);
    const changeHandler=(e)=>{
        setFilter(e.target.value);
        onUpdate({
            filter:e.target.value,
            show:show
        });
    }
    const showOnChange=(e)=>{
        setShow(e.target.checked);
        onUpdate({
            filter:filter,
            show:e.target.checked
        });
    }
    return(<div>
        <input type={"text"} value={filter} onChange={changeHandler}/>
        <br/>
        <label>
            <input type={"checkbox"} checked={show} onChange={showOnChange}/>
            Only show product in stocks
        </label>

    </div>);
}
function ProductTable({items})
{
    let group = groupItemByCategory(items);
    //console.log('Group ',group);
    let categories = Object.keys(group);
    //console.log('Category ',categories);
    return (<div>
        <div className={"product-table-header"}>
            Name
        </div>
        <div className={"product-table-header"}>
            Price
        </div>
        {
            categories.map(category => <ProductCategoryRow
                                            key={category}
                                            items={group[category]} />)
        }

    </div>);
}



function ProductCategoryRow({items})
{
    //console.log('ProductCategoryRow items ',items);
    return (<div>
        <div className={"product-category-header"}>
            {items[0].category}
        </div>
        <div>
            {
                items.map(item => <ProductRow key={item.name} item={item}/>)
            }
        </div>
    </div>)
}
function ProductRow({item}) {
    let style ={

    }
    if(!item.stocked){
        style = {
            color:'red',
        }
    }
    return <div>
        <div className={"product-item"} style={style}>
            {item.name}
        </div>
        <div className={"product-item"}>
            {item.price}
        </div>
    </div>;
}
export default function FilterableProductTableDemo()
{
    return (<div>
        <FilterableProductTable />
    </div>);
}