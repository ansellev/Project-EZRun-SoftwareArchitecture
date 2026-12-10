export default function EmptyState({
    title,
    description,
    action = null,
}) {
    return (
        <div className="rounded-[8px] border border-[#374151] bg-[#1A1A20] py-12 px-6 text-center">
            <h3 className="text-[18px] font-semibold leading-[22px] text-[#FFFFFF]">
                {title}
            </h3>

            <p className="mt-2 text-[14px] leading-[22px] tracking-[0.12px] text-[#A1A1AA] max-w-md mx-auto">
                {description}
            </p>

            {action && (
                <div className="mt-5 flex justify-center">
                    {action}
                </div>
            )}
        </div>
    );
}
