import {useGetAllTodosQuery} from "@/lib/features/todos/todoApiSlice";

export default function Page()
{
    const { data, isError, isLoading, isSuccess } = useGetAllTodosQuery(undefined);
    return (<div>
        To do count
        {
            data && data.length
        }
    </div>);
}