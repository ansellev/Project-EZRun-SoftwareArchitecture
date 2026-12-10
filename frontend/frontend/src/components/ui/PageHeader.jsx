export default function PageHeader({
    title,
    subtitle,
    action,
}) {
    return (
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8 pb-5 border-b border-[#374151]">
            <div>
                <h1 className="text-[28px] sm:text-[32px] font-bold leading-[38px] text-[#FFFFFF]">
                    {title}
                </h1>

                {subtitle && (
                    <p className="text-[#A1A1AA] mt-1.5 text-[14px] sm:text-[16px] leading-[24px] tracking-[0.12px] max-w-2xl">
                        {subtitle}
                    </p>
                )}
            </div>

            {action && (
                <div className="flex items-center gap-3 self-start md:self-auto shrink-0">
                    {action}
                </div>
            )}
        </div>
    );
}
