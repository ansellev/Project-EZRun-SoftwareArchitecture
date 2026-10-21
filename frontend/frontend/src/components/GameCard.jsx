export default function GameCard({
    game,
    onEdit,
    onDelete,
    admin = false,
}) {

    const apiUrl =
        import.meta.env.VITE_API_URL ||
        "http://localhost:3000";

    const imageUrl = game.image_url
        ? `${apiUrl}${game.image_url}`
        : null;

    return (
        <div className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-[#1e1f22] transition-all duration-300 hover:-translate-y-1 hover:border-[#5865F2]/50 hover:shadow-xl hover:shadow-[#5865F2]/10">

            {/* IMAGE */}

            <div className="relative h-52 overflow-hidden bg-[#111214]">

                {imageUrl ? (
                    <img
                        src={imageUrl}
                        alt={game.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="h-full w-full flex items-center justify-center bg-gradient-to-br from-[#313338] to-[#1e1f22]">
                        <span className="text-6xl opacity-40">
                            🎮
                        </span>
                    </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent pointer-events-none" />

            </div>

            {/* CONTENT */}

            <div className="p-5">

                <h3 className="text-xl font-bold text-white truncate">
                    {game.title}
                </h3>

                <p className="mt-2 text-sm text-slate-400 line-clamp-2 min-h-[40px]">
                    {game.description || "No description available."}
                </p>

                {/* ADMIN ACTIONS */}

                {admin && (
                    <div className="flex gap-3 mt-5">

                        <button
                            type="button"
                            onClick={() => onEdit(game)}
                            className="flex-1 rounded-xl border border-slate-700 bg-[#313338] px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:bg-[#3b3d44] hover:text-white"
                        >
                            Edit
                        </button>

                        <button
                            type="button"
                            onClick={() => onDelete(game.game_id)}
                            className="flex-1 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm font-semibold text-red-400 transition hover:bg-red-500/20"
                        >
                            Delete
                        </button>

                    </div>
                )}

            </div>

        </div>
    );
}