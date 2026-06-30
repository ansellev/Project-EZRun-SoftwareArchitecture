export default function StatCard({
    title,
    value,
    color,
}) {
    return (
        <div
            className="glass p-6 rounded-2xl border border-cyan-500/30
                       shadow-[0_0_20px_rgba(0,255,255,.15)]
                       hover:scale-105 duration-300"
        >
            <h2
                className="text-gray-400 text-sm uppercase tracking-wider"
            >
                {title}
            </h2>

            <h1
                className={`text-5xl font-bold mt-3 ${color}`}
            >
                {value}
            </h1>
        </div>
    );
}