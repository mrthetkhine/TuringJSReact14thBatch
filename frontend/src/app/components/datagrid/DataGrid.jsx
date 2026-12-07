import './datagrid.css';
import {useState} from "react";

function TableHeader({column,onClick,order}) {
    return <th
        onClick={onClick}
        width={column.width}
        className={"header"}>
        {column.headerName}
        {
            order?'  ⇧':'  ⇩'
        }
    </th>;
}
function Header({columns,headerClick,order}) {

    return (<thead>
    <tr>
        {
            columns.map((column,index) => <TableHeader
                key={column.field}
                onClick={()=>headerClick(column,index)}
                column={column}
                order={order[index]}/>
                )
        }
    </tr>
    </thead>);
}
function TableBody({rows,columns}) {
    return (<tbody>
    {
        rows.map(row =><tr key={row.id}>
                {
                    columns.map(column=><td key={column.field} width={column.width}>
                        {
                            !column.valueGetter && row[column.field]
                        }
                        {
                            column.valueGetter && column.valueGetter(row[column.field],row)
                        }
                    </td>)
                }
            </tr>
        )
    }
    </tbody>)
}
export default function DataGrid({columns,rows})
{
    const [data,setData] = useState(rows);
    let [ascendingOrder, setAscendingOrder] = useState(columns.map(col=>true));//ascending
    const headerClick = (column,index)=>{
        console.log('click on header',column);
        console.log('colindex ',index);
        let value = data[0][column.field] ||'';
        let order = ascendingOrder[index];
        if(column.type !== 'number') {

            data.sort((a,b)=> {
                let str1 = a[column.field] ||'';
                let str2 = b[column.field] ||'';
                return order? str1.localeCompare(str2): str2.localeCompare(str1);
            });
        }
        else
        {
            data.sort((a,b)=> {
                return order?a[column.field] - b[column.field]: b[column.field] - a[column.field];
            });
        }

        console.log('sorted data',data);
        let newOrder  = [...ascendingOrder];
        newOrder[index] = !order;
        setAscendingOrder(newOrder);
        setData([...data]);
    }
    return(<table>
        <Header columns={columns} headerClick={headerClick} order={ascendingOrder}/>
        <TableBody columns={columns} rows={data}/>

    </table>);
}