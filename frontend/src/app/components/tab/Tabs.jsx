import {useState} from "react";
import './tab.css';
import classNames from 'classnames';

export function Tab({label,children})
{
    return(<div>
        {children}
    </div>);
}

function TabHeader({label,onClick,active}) {
    const headerClass = classNames({
        'tab-header': true,
        'active-tab': active,

    });
    return <div
        className={headerClass}
        onClick={onClick}>
        {label}
    </div>;
}

export default function Tabs({children}) {

    const [activeTab, setActiveTab] = useState(0);
    return(<div>
        {
            children.map((child,index)=><TabHeader key={child.props.label}
                                                   active={activeTab === index}
                                                   label={child.props.label}
                                                   onClick={() => setActiveTab(index)}
                                                   />)
        }
        <div className={'tab-content'}>
            {
                children[activeTab]
            }
        </div>

    </div>);
}