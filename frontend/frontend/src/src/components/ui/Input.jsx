export default function Input({

    label,

    type = "text",

    placeholder,

    value,

    onChange,

    name,

    required = false,

    error,

    className = "",

    ...props

}) {

    return (

        <div className={`flex flex-col gap-2 w-full ${className}`}>

            {label && (

                <label className="text-sm font-semibold text-slate-300">

                    {label}

                    {required && <span className="text-red-500 ml-1">*</span>}

                </label>

            )}

            <input

                type={type}

                placeholder={placeholder}

                value={value}

                onChange={onChange}

                name={name}

                required={required}

                className="input"

                {...props}

            />

            {error && (

                <span className="text-xs text-red-400 mt-1">

                    {error}

                </span>

            )}

        </div>

    );

}