export default function SectionTitle({
    children,
    subtitle,
    action = null,
    className = "",
}) {
    return (
        <div className={`flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5 ${className}`}>
            <div>
                <h2 className="text-[20px] sm:text-[24px] font-bold leading-[29px] text-[#FFFFFF]">
                    {children}
                </h2>
                {subtitle && (
                    <p className="mt-1 text-[14px] leading-[22px] tracking-[0.12px] text-[#A1A1AA]">
                        {subtitle}
                    </p>
                )}
            </div>
            {action && <div className="shrink-0">{action}</div>}
        </div>
    );
}
