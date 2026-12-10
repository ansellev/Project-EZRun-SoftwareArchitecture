import { useEffect } from "react";
import { FaTimes } from "react-icons/fa";

export default function Modal({
    open,
    title,
    subtitle,
    children,
    onClose,
    size = "md",
}) {
    useEffect(() => {
        function handleEsc(e) {
            if (e.key === "Escape") {
                onClose();
            }
        }

        if (open) {
            document.addEventListener("keydown", handleEsc);
            document.body.style.overflow = "hidden";
        }

        return () => {
            document.removeEventListener("keydown", handleEsc);
            document.body.style.overflow = "auto";
        };
    }, [open, onClose]);

    if (!open) return null;

    const sizes = {
        sm: "max-w-md",
        md: "max-w-2xl",
        lg: "max-w-4xl",
        xl: "max-w-6xl",
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                onClick={onClose}
                className="absolute inset-0 bg-[#0B0B0F]/85 animate-fadeIn"
            />

            <div
                className={`relative w-full ${sizes[size]} rounded-[8px] border border-[#374151] bg-[#1A1A20] animate-scaleIn overflow-hidden`}
            >
                <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-[#374151] bg-[#101014]">
                    <div>
                        <h2 className="text-[20px] font-semibold leading-[24px] text-[#FFFFFF]">
                            {title}
                        </h2>

                        {subtitle && (
                            <p className="mt-1 text-[14px] leading-[20px] text-[#A1A1AA]">
                                {subtitle}
                            </p>
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close modal"
                        className="w-8 h-8 rounded-[8px] border border-[#374151] bg-[#1A1A20] text-[#A1A1AA] hover:text-[#FFFFFF] hover:border-[#33BFFF] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                    >
                        <FaTimes className="text-xs" />
                    </button>
                </div>

                <div className="p-5 sm:p-6 max-h-[75vh] overflow-y-auto">
                    {children}
                </div>
            </div>
        </div>
    );
}
