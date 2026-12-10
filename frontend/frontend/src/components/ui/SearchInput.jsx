import { FaSearch } from "react-icons/fa";

export default function SearchInput({
    value,
    onChange,
    placeholder = "Search...",
}) {
    return (
        <div className="flex items-center gap-2.5 h-[40px] w-full rounded-full border border-[#374151] bg-[#1A1A20] px-4 focus-within:border-[#33BFFF] transition-colors">
            <FaSearch className="text-[#A1A1AA] text-xs shrink-0 pointer-events-none" />

            <input
                type="text"
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className="w-full bg-transparent text-[14px] leading-[20px] tracking-[0.12px] text-[#FFFFFF] placeholder:text-[#A1A1AA] focus:outline-none"
            />
        </div>
    );
}
