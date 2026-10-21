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

            document.addEventListener(

                "keydown",

                handleEsc

            );

            document.body.style.overflow = "hidden";

        }

        return () => {

            document.removeEventListener(

                "keydown",

                handleEsc

            );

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

        <div

            className="
            fixed
            inset-0
            z-50
            flex
            items-center
            justify-center"

        >

            {/* Background */}

            <div

                onClick={onClose}

                className="
                absolute
                inset-0
                bg-black/70
                backdrop-blur-sm
                animate-fadeIn"

            />

            {/* Modal */}

            <div

                className={`
                relative
                w-full
                mx-4
                ${sizes[size]}
                rounded-3xl
                border
                border-slate-800
                bg-[#23272A]
                shadow-2xl
                animate-scaleIn
                overflow-hidden
                `}

            >

                {/* Header */}

                <div

                    className="
                    flex
                    items-start
                    justify-between
                    p-8
                    border-b
                    border-slate-700"

                >

                    <div>

                        <h2

                            className="
                            text-3xl
                            font-bold
                            text-white"

                        >

                            {title}

                        </h2>

                        {

                            subtitle &&

                            <p

                                className="
                                mt-2
                                text-slate-400"

                            >

                                {subtitle}

                            </p>

                        }

                    </div>

                    <button

                        onClick={onClose}

                        className="
                        w-10
                        h-10
                        rounded-xl
                        hover:bg-slate-700
                        transition"

                    >

                        <FaTimes />

                    </button>

                </div>

                {/* Body */}

                <div

                    className="
                    p-8
                    max-h-[75vh]
                    overflow-y-auto"

                >

                    {children}

                </div>

            </div>

        </div>

    );

}