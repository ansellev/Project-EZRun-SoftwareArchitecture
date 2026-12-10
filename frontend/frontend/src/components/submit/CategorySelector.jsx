import { FaLayerGroup } from "react-icons/fa";
import EmptyState from "../ui/EmptyState";

export default function CategorySelector({ categories, selected, onSelect }) {
    if (!categories || categories.length === 0) {
        return (
            <EmptyState
                title="No Categories Found"
                description="This game does not have any run categories yet. Please choose another game or contact an admin."
            />
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {categories.map((category) => {
                const isSelected = selected?.category_id === category.category_id;

                return (
                    <button
                        key={category.category_id}
                        type="button"
                        onClick={() => onSelect(category)}
                        className={`rounded-[8px] border p-4 text-center transition-colors cursor-pointer flex flex-col items-center justify-center gap-2.5 ${
                            isSelected
                                ? "bg-[#1A1A20] border-[#33BFFF]"
                                : "bg-[#101014] border-[#374151] hover:border-[#33BFFF]"
                        }`}
                    >
                        <div className="w-9 h-9 rounded-[8px] bg-[#1A1A20] border border-[#374151] flex items-center justify-center text-[#33BFFF]">
                            <FaLayerGroup className="text-sm" />
                        </div>
                        <h2 className="text-[16px] font-semibold text-[#FFFFFF]">
                            {category.name}
                        </h2>
                    </button>
                );
            })}
        </div>
    );
}
