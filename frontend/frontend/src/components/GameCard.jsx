import { Link } from "react-router-dom";
import { FaEdit, FaGamepad, FaTrash, FaTrophy } from "react-icons/fa";

export default function GameCard({
    game,
    onEdit,
    onDelete,
    admin = false,
}) {
    const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";
    const imageUrl = game.image_url ? `${apiUrl}${game.image_url}` : null;

    return (
        <div className="group flex flex-col overflow-hidden rounded-[8px] border border-[#374151] bg-[#101014] transition-colors duration-150 hover:border-[#33BFFF]">
            {/* GAME ARTWORK */}
            <div className="relative h-48 overflow-hidden bg-[#1A1A20] border-b border-[#374151]">
                {imageUrl ? (
                    <img
                        src={imageUrl}
                        alt={game.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                ) : (
                    <div className="h-full w-full flex items-center justify-center bg-[#1A1A20] text-[#33BFFF]/50">
                        <FaGamepad className="text-4xl" />
                    </div>
                )}
            </div>

            {/* METADATA */}
            <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                <div>
                    <h3 className="text-[18px] font-semibold leading-[22px] text-[#FFFFFF] truncate">
                        {game.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-[22px] text-[#A1A1AA] line-clamp-2 min-h-[44px]">
                        {game.description || "No description available."}
                    </p>
                </div>

                <div className="space-y-2 pt-3 border-t border-[#374151]">
                    <Link
                        to={`/leaderboard?gameId=${game.game_id}`}
                        className="w-full h-[40px] rounded-[8px] bg-[#FFFFFF] hover:bg-[#E4E4E7] text-[#000000] text-[14px] font-medium inline-flex items-center justify-center gap-2 transition-colors"
                    >
                        <FaTrophy className="text-xs" />
                        <span>View Leaderboard</span>
                    </Link>

                    {admin && (
                        <div className="flex gap-2">
                            <button
                                type="button"
                                onClick={() => onEdit(game)}
                                className="flex-1 h-9 rounded-[4px] border border-[#374151] bg-[#1A1A20] hover:border-[#33BFFF] px-3 text-[13px] font-medium text-[#FFFFFF] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                            >
                                <FaEdit className="text-xs" />
                                <span>Edit</span>
                            </button>

                            <button
                                type="button"
                                onClick={() => onDelete(game.game_id)}
                                className="flex-1 h-9 rounded-[4px] border border-[#FF5A5F]/50 bg-[#FF5A5F]/15 hover:bg-[#FF5A5F] px-3 text-[13px] font-medium text-[#FF5A5F] hover:text-[#FFFFFF] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                            >
                                <FaTrash className="text-xs" />
                                <span>Delete</span>
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
