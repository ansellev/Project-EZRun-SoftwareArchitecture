import { FaGamepad } from "react-icons/fa";
import EmptyState from "../ui/EmptyState";

export default function GameSelector({ games, selected, onSelect }) {
    if (!games || games.length === 0) {
        return (
            <EmptyState
                title="No Games Available"
                description="Ask an administrator to add a game before submitting a run."
            />
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {games.map((game) => {
                const isSelected = selected?.game_id === game.game_id;

                return (
                    <button
                        key={game.game_id}
                        type="button"
                        onClick={() => onSelect(game)}
                        className={`text-left rounded-[8px] border p-4 transition-colors cursor-pointer ${
                            isSelected
                                ? "bg-[#1A1A20] border-[#33BFFF]"
                                : "bg-[#101014] border-[#374151] hover:border-[#33BFFF]"
                        }`}
                    >
                        <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-[8px] bg-[#1A1A20] border border-[#374151] flex items-center justify-center shrink-0 text-[#33BFFF]">
                                <FaGamepad className="text-base" />
                            </div>

                            <div className="min-w-0">
                                <h2 className="text-[16px] font-semibold text-[#FFFFFF] truncate">
                                    {game.title}
                                </h2>
                                <p className="text-[13px] leading-[19px] text-[#A1A1AA] mt-1 line-clamp-2">
                                    {game.description || "Select to view categories."}
                                </p>
                            </div>
                        </div>
                    </button>
                );
            })}
        </div>
    );
}
