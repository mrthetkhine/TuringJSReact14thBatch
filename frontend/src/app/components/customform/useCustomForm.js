import {useState} from "react";

export default function useCustomForm(defaultValue)
{
    let [state, setState] = useState(defaultValue);
    let [errors, setErrors] = useState({});
    let validators = {};
    const onChangeHandler = (e) => {
        console.log('onChange', e.target.name);
        setState({
            ...state,
            [e.target.name]: e.target.value
        })
        setErrors({});
    }
    function register(fieldName,validator)
    {
        if(validator)
        {
            validators[fieldName] = validator;
        }
        return {
            name: fieldName,
            value: state[fieldName],
            onChange: onChangeHandler
        }
    }
    function handleSubmit(submitFun)
    {
        return function(e)
        {
            e.preventDefault();
            let currentErrors = {};
            let valid = true;
            for(let field in validators)
            {
                let validationResult =  validators[field](state[field]);
                if(typeof validationResult == 'string')
                {
                    valid = false;
                    currentErrors = {
                        ...currentErrors,
                        [field]: validationResult
                    };
                }
                console.log('Validate field ',field, 'result ', validationResult);
            }
            console.log('isForm valid ',valid);
            console.log('errors ',currentErrors);
            if(valid)
            {
                submitFun(state);
            }
            else
            {
                console.log('set Errors ', errors);
                setErrors({
                    ...currentErrors,
                });
            }

        }
    }
    return {
        errors,
        register,
        handleSubmit,
    }
}