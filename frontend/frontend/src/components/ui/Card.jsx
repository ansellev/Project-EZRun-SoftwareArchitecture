export default function Card({
    children,
    className = "",
    variant = "neutral",
    onClick,
}) {
    const variants = {
        neutral: "bg-[#101014]",
        surface: "bg-[#1A1A20]",
    };

    return (
        <div
            onClick={onClick}
            className={`${variants[variant] || variants.neutral} text-[#FFFFFF] border border-[#374151] rounded-[8px] p-4 ${className}`}
        >
            {children}
        </div>
    );
}
