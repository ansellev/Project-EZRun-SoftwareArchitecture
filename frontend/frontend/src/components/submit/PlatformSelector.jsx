import {
    FaDesktop,
    FaGamepad,
    FaMobileAlt,
    FaPlaystation,
    FaXbox,
} from "react-icons/fa";

const platforms = [
    { name: "PC", icon: <FaDesktop /> },
    { name: "PS5", icon: <FaPlaystation /> },
    { name: "Xbox", icon: <FaXbox /> },
    { name: "Switch", icon: <FaGamepad /> },
    { name: "Mobile", icon: <FaMobileAlt /> },
];

export default function PlatformSelector({ platform, setPlatform }) {
    return (
        <div className="surface-card p-5 mt-5">
            <h2 className="text-[18px] font-semibold text-[#FFFFFF] mb-1">
                Platform
            </h2>
            <p className="text-[13px] text-[#A1A1AA] mb-4">
                Select the hardware used for your run.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                {platforms.map((item) => {
                    const selected = platform === item.name;
                    return (
                        <button
                            key={item.name}
                            type="button"
                            onClick={() => setPlatform(item.name)}
                            className={`p-3.5 rounded-[8px] border flex flex-col items-center justify-center gap-2 transition-colors cursor-pointer ${
                                selected
                                    ? "border-[#33BFFF] bg-[#1A1A20] text-[#33BFFF]"
                                    : "border-[#374151] bg-[#1A1A20] text-[#A1A1AA] hover:border-[#33BFFF] hover:text-[#FFFFFF]"
                            }`}
                        >
                            <div className="text-xl">{item.icon}</div>
                            <div className="text-[13px] font-medium text-[#FFFFFF]">
                                {item.name}
                            </div>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
