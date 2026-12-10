import { FaClock } from "react-icons/fa";

function TimeInput({ label, value, onChange, maxLength, placeholder }) {
    return (
        <div className="flex flex-col items-center">
            <label className="text-[#A1A1AA] mb-1.5 text-[12px] font-medium">
                {label}
            </label>
            <input
                value={value}
                onChange={onChange}
                maxLength={maxLength}
                placeholder={placeholder}
                inputMode="numeric"
                className="w-full h-16 rounded-[8px] bg-[#1A1A20] border border-[#374151] text-center text-[24px] font-mono font-bold text-[#FFFFFF] outline-none focus:border-[#33BFFF] transition-colors"
            />
        </div>
    );
}

export default function TimePicker({ time, setTime }) {
    function update(field, rawValue) {
        const cleaned = rawValue.replace(/\D/g, "");
        setTime((prev) => ({
            ...prev,
            [field]: cleaned,
        }));
    }

    return (
        <div className="surface-card p-5">
            <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-[8px] bg-[#1A1A20] border border-[#374151] flex items-center justify-center text-[#33BFFF]">
                    <FaClock className="text-sm" />
                </div>
                <div>
                    <h2 className="text-[18px] font-semibold text-[#FFFFFF]">
                        Run Time
                    </h2>
                    <p className="text-[13px] text-[#A1A1AA]">
                        Enter your final run duration (HH : MM : SS).
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
                <TimeInput
                    label="Hours"
                    value={time.hours}
                    onChange={(e) => update("hours", e.target.value)}
                    maxLength={2}
                    placeholder="00"
                />
                <TimeInput
                    label="Minutes"
                    value={time.minutes}
                    onChange={(e) => update("minutes", e.target.value)}
                    maxLength={2}
                    placeholder="00"
                />
                <TimeInput
                    label="Seconds"
                    value={time.seconds}
                    onChange={(e) => update("seconds", e.target.value)}
                    maxLength={2}
                    placeholder="00"
                />
            </div>
        </div>
    );
}
