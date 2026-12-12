import {useForm} from "react-hook-form";
import useCustomForm from "@/app/components/customform/useCustomForm";

function notEmpty(message)
{
    return function (value)
    {
        if(value === '')
        {
            return message;
        }
        else {
            return true;
        }
    }

}
export default function CustomFormDemo() {
    const { register, handleSubmit,errors } = useCustomForm({
        firstName:'T',
        lastName:'U',
        age:10,
    });
    console.log('Form errors ',errors);
    const onSubmit = (data) =>{

        console.log('form submit',data);
    }

    return(<form onSubmit={handleSubmit(onSubmit)}>
        <label> First Name:</label>
        <input {...register("firstName",notEmpty("First Name must not be empty")) } />
        {errors.firstName && <p >{errors.firstName}</p>}
        <br/>
        <label> Last Name:</label>
        <input {...register("lastName",notEmpty("Last Name must not be empty"))} />
        {errors.lastName && <p >{errors.lastName}</p>}
        <br/>
        <label> Age:</label>
        <input type="number" {...register("age")} />
        {errors.age && <p >{errors.age}</p>}
        <br/>
        <input type="submit" />
    </form>);
}