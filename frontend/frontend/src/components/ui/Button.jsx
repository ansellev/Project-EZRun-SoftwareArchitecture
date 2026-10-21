export default function Button({

    children,

    onClick,

    type = "button",

    variant = "primary",

    className = "",

    disabled = false,

}) {

    const variants = {

        primary:
            "bg-[#5865F2] hover:bg-[#4752C4] text-white",

        secondary:
            "bg-[#2B2D31] hover:bg-[#313338] text-white",

        success:
            "bg-emerald-600 hover:bg-emerald-700 text-white",

        danger:
            "bg-red-600 hover:bg-red-700 text-white",

        outline:
            "border border-slate-600 hover:border-[#5865F2] bg-transparent text-white",

    };

    return (

        <button

            type={type}

            onClick={onClick}

            disabled={disabled}

            className={`
                inline-flex
                items-center
                justify-center
                gap-2
                rounded-xl
                px-6
                py-3
                font-semibold
                transition-all
                duration-200
                disabled:opacity-50
                disabled:cursor-not-allowed
                ${variants[variant]}
                ${className}
            `}

        >

            {children}

        </button>

    );

}