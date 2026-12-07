import Tabs,{Tab} from "@/app/components/tab/Tabs";

export default function TabDemo()
{
    return(<div>
        TabDemo
        <Tabs>
            <Tab label={"Tab1"} key={1}>
                Tab1 Content
            </Tab>
            <Tab label={"Tab2"} key={2}>
                Tab2 Content
            </Tab>
            <Tab label={"Tab3"} key={3}>
                Tab3 Content
            </Tab>
        </Tabs>
    </div>);
}