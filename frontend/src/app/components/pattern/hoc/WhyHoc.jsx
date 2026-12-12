import useAuth from "@/app/components/pattern/hoc/useAuth";

function Page1()
{
    let auth = useAuth();
    if(auth)
    {
        return (<div> Page 1</div>);
    }
    else
    {
        return (<div> Login</div>);
    }
}
function Page2()
{
    let auth = useAuth();
    if(auth)
    {
        return (<div> Page 2</div>);
    }
    else
    {
        return (<div> Login</div>);
    }
}
export default function WhyHoc()
{
    return(<div>
        <Page1/>
        <Page2/>
    </div>);
}