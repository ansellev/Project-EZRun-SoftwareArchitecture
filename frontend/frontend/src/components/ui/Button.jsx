export default function Button({
    children,
    onClick,
    type = "button",
    variant = "primary",
    size = "md",
    as: Component = "button",
    className = "",
    disabled = false,
    ...props
}) {
    const variants = {
        primary:
            "bg-[#FFFFFF] hover:bg-[#E4E4E7] text-[#000000] rounded-[8px]",
        secondary:
            "bg-transparent border border-[#FFFFFF]/80 hover:border-[#33BFFF] hover:text-[#33BFFF] text-[#FFFFFF] rounded-[4px]",
        accent:
            "bg-[#33BFFF] hover:bg-[#66CEFF] text-[#000000] rounded-[8px]",
        surface:
            "bg-[#1A1A20] hover:border-[#33BFFF] border border-[#374151] text-[#FFFFFF] rounded-[8px]",
        outline:
            "bg-transparent border border-[#374151] hover:border-[#33BFFF] text-[#FFFFFF] rounded-[8px]",
        danger:
            "bg-[#FF5A5F] hover:bg-[#E0484D] text-[#FFFFFF] rounded-[8px]",
        success:
            "bg-[#22C55E] hover:bg-[#16A34A] text-[#000000] rounded-[8px]",
        link:
            "bg-transparent text-[#FFFFFF] hover:text-[#33BFFF] rounded-none px-0 py-0 h-auto",
    };

    const sizes = {
        sm: "h-8 px-3 text-[13px] leading-[18px]",
        md: "h-[40px] px-4 text-[14px] leading-[20px]",
        lg: "h-[44px] px-5 text-[15px] leading-[22px]",
    };

    const sizeClass = variant === "link" ? "text-[14px] leading-[20px]" : sizes[size];

    return (
        <Component
            {...(Component === "button" ? { type, disabled } : {})}
            onClick={onClick}
            className={`inline-flex items-center justify-center gap-2 font-medium transition-colors duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${sizeClass} ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </Component>
    );
}
