import {useForm} from "react-hook-form";

export default function ComplexForm()
{
    const { register, handleSubmit } = useForm();
    const onSubmit = (data) => console.log(data)

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <label> First Name:</label>
                <input {...register("firstName", { required: true, maxLength: 20 })} />
            <br/>
            <label> Last Name:</label>
            <input {...register("lastName", { pattern: /^[A-Za-z]+$/i })} />
            <br/>
            <label> Age:</label>
            <input type="number" {...register("age", { min: 18, max: 99 })} />
            <br/>
            <input type="submit" />
        </form>
    )
}