import {
    FaArrowRight,
    FaEdit,
    FaGamepad,
    FaLayerGroup,
    FaTrash,
} from "react-icons/fa";
import Card from "./ui/Card";
import Button from "./ui/Button";
import { isAdmin } from "../utils/auth";

export default function CategoryCard({
    category,
    onEdit,
    onDelete,
    onView,
}) {
    return (
        <Card className="flex flex-col justify-between gap-4 transition-colors duration-150 hover:border-[#33BFFF]">
            <div>
                <div className="w-10 h-10 rounded-[8px] bg-[#1A1A20] border border-[#374151] flex items-center justify-center">
                    <FaLayerGroup className="text-base text-[#33BFFF]" />
                </div>

                <h2 className="mt-4 text-[18px] font-semibold leading-[22px] text-[#FFFFFF]">
                    {category.name}
                </h2>

                <div className="mt-2 flex items-center gap-2 text-[14px] text-[#A1A1AA]">
                    <FaGamepad className="shrink-0 text-xs" />
                    <span className="truncate">
                        {category.game?.title || "Unknown Game"}
                    </span>
                </div>
            </div>

            <div className="flex items-center gap-2 pt-3 border-t border-[#374151]">
                <Button
                    size="sm"
                    variant="primary"
                    className="flex-1"
                    onClick={() => onView(category)}
                >
                    <span>Leaderboard</span>
                    <FaArrowRight className="text-[11px]" />
                </Button>

                {isAdmin() && (
                    <>
                        <Button
                            size="sm"
                            variant="surface"
                            onClick={() => onEdit(category)}
                            aria-label={`Edit ${category.name}`}
                        >
                            <FaEdit className="text-xs" />
                        </Button>

                        <Button
                            size="sm"
                            variant="danger"
                            onClick={() => onDelete(category.category_id)}
                            aria-label={`Delete ${category.name}`}
                        >
                            <FaTrash className="text-xs" />
                        </Button>
                    </>
                )}
            </div>
        </Card>
    );
}
