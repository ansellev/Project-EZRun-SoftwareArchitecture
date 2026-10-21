import {
    FaGamepad,
    FaLayerGroup,
    FaClock,
    FaCheckCircle,
} from "react-icons/fa";

const steps = [
    {
        title: "Game",
        icon: <FaGamepad />,
    },
    {
        title: "Category",
        icon: <FaLayerGroup />,
    },
    {
        title: "Time",
        icon: <FaClock />,
    },
    {
        title: "Review",
        icon: <FaCheckCircle />,
    },
];

export default function Stepper({ currentStep }) {

    return (

        <div className="mb-12">

            <div className="flex items-center justify-between">

                {

                    steps.map((step, index) => {

                        const active = currentStep >= index + 1;

                        return (

                            <div
                                key={step.title}
                                className="flex-1 flex items-center"
                            >

                                <div className="flex flex-col items-center">

                                    <div
                                        className={`
                                        w-14
                                        h-14
                                        rounded-full
                                        flex
                                        items-center
                                        justify-center
                                        text-xl
                                        transition-all
                                        duration-300
                                        ${
                                            active
                                                ? "bg-[#5865F2] text-white shadow-lg shadow-[#5865F2]/40"
                                                : "bg-[#2B2D31] text-slate-500"
                                        }
                                    `}
                                    >

                                        {step.icon}

                                    </div>

                                    <p
                                        className={`
                                        mt-3
                                        text-sm
                                        font-semibold
                                        ${
                                            active
                                                ? "text-white"
                                                : "text-slate-500"
                                        }
                                    `}
                                    >

                                        {step.title}

                                    </p>

                                </div>

                                {

                                    index < steps.length - 1 && (

                                        <div
                                            className={`
                                            flex-1
                                            h-1
                                            mx-4
                                            rounded-full
                                            ${
                                                currentStep > index + 1
                                                    ? "bg-[#5865F2]"
                                                    : "bg-[#2B2D31]"
                                            }
                                        `}
                                        />

                                    )

                                }

                            </div>

                        );

                    })

                }

            </div>

        </div>

    );

}