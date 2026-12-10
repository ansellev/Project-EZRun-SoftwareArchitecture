export default function Loading({ label = "Loading..." }) {
    return (
        <div className="flex flex-col items-center justify-center gap-3 py-14">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#33BFFF] border-t-transparent" />
            {label && (
                <p className="text-[14px] text-[#A1A1AA]">
                    {label}
                </p>
            )}
        </div>
    );
}
