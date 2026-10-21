export default function Badge({

    children,

    color = "primary",

}) {

    const colors = {

        primary:
            "bg-[#5865F2]/20 text-[#8EA1FF]",

        success:
            "bg-emerald-500/20 text-emerald-400",

        warning:
            "bg-yellow-500/20 text-yellow-400",

        danger:
            "bg-red-500/20 text-red-400",

    };

    return (

        <span

            className={`
                inline-flex
                rounded-full
                px-3
                py-1
                text-sm
                font-medium
                ${colors[color]}
            `}

        >

            {children}

        </span>

    );

}