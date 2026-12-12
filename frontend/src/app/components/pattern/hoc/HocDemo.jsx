import withAuth from "@/app/components/pattern/hoc/withAuth";
import withLogger from "@/app/components/pattern/hoc/withLogger";

function Page1()
{
    return (<div>
        Page 1
    </div>);
}
function Page2()
{
    return (<div>
        Page 2
    </div>);
}
const Page1WithAuth = withAuth(withLogger( Page1));
const Page2WithAuth = withAuth(Page2);

export default function HocDemo()
{
    return(<div>
        HOC Demo
        <Page1WithAuth/>
        <Page2WithAuth/>
    </div>);
}