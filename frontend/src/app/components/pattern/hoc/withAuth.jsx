import useAuth from "@/app/components/pattern/hoc/useAuth";

export default function withAuth(Component) {
    return function ComponentWithAuth(props) {
        let auth = useAuth();
        if(auth)
        {
            return <Component {...props} />;
        }
        else
        {
            return (<div>
                Login
            </div>);
        }
    };
}