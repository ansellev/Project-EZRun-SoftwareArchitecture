import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

export default function QuickAccessCard({
    icon,
    title,
    description,
    to,
}) {
    return (
        <Link
            to={to}
            className="group flex items-center justify-between gap-4 rounded-[8px] border border-[#374151] bg-[#101014] p-4 transition-colors duration-150 hover:border-[#33BFFF]"
        >
            <div className="flex items-center gap-3.5 min-w-0">
                <div className="h-10 w-10 shrink-0 rounded-[8px] bg-[#1A1A20] border border-[#374151] flex items-center justify-center text-base text-[#33BFFF]">
                    {icon}
                </div>

                <div className="min-w-0">
                    <h3 className="text-[16px] font-semibold text-[#FFFFFF] truncate">
                        {title}
                    </h3>
                    <p className="mt-0.5 text-[13px] text-[#A1A1AA] truncate">
                        {description}
                    </p>
                </div>
            </div>

            <FaArrowRight className="shrink-0 text-xs text-[#A1A1AA] group-hover:text-[#33BFFF] group-hover:translate-x-0.5 transition-all" />
        </Link>
    );
}
