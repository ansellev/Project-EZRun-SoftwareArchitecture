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
        <div className={`flex flex-col gap-1.5 w-full ${className}`}>
            {label && (
                <label className="text-[14px] font-medium leading-[20px] text-[#FFFFFF]">
                    {label}
                    {required && <span className="text-[#FF5A5F] ml-1">*</span>}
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
                <span className="text-[12px] text-[#FF5A5F]">
                    {error}
                </span>
            )}
        </div>
    );
}
