export default function StatCard({
    title,
    value,
    icon,
    subtitle,
    accentClass = "text-[#FFFFFF]",
}) {
    return (
        <div className="surface-panel p-4 transition-colors duration-150 hover:border-[#33BFFF]">
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="text-[12px] font-medium text-[#A1A1AA]">
                        {title}
                    </p>

                    <h3 className={`mt-1.5 text-[24px] font-bold leading-[29px] ${accentClass}`}>
                        {value}
                    </h3>

                    {subtitle && (
                        <p className="mt-2 text-[12px] text-[#A1A1AA]">
                            {subtitle}
                        </p>
                    )}
                </div>

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-[#101014] border border-[#374151] text-sm text-[#33BFFF]">
                    {icon}
                </div>
            </div>
        </div>
    );
}
