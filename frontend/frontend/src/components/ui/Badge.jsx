export default function Badge({
    children,
    color = "default",
    className = "",
}) {
    const colors = {
        default: "bg-[#1A1A20] text-[#FFFFFF] border border-[#374151]",
        primary: "bg-[#33BFFF]/15 text-[#33BFFF] border border-[#33BFFF]/40",
        muted: "bg-[#1A1A20] text-[#A1A1AA] border border-[#374151]",
        success: "bg-[#22C55E]/15 text-[#4ADE80] border border-[#22C55E]/40",
        warning: "bg-[#F59E0B]/15 text-[#FBBF24] border border-[#F59E0B]/40",
        danger: "bg-[#FF5A5F]/15 text-[#FF5A5F] border border-[#FF5A5F]/40",
    };

    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium leading-[18px] ${colors[color] || colors.default} ${className}`}
        >
            {children}
        </span>
    );
}
