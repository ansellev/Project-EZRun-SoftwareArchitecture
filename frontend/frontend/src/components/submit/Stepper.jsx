import {
    FaCheckCircle,
    FaClock,
    FaGamepad,
    FaLayerGroup,
} from "react-icons/fa";

const steps = [
    { title: "Game", icon: <FaGamepad /> },
    { title: "Category", icon: <FaLayerGroup /> },
    { title: "Time & Proof", icon: <FaClock /> },
    { title: "Review", icon: <FaCheckCircle /> },
];

export default function Stepper({ currentStep }) {
    return (
        <div className="mb-6 surface-panel p-4">
            <div className="grid grid-cols-4 gap-2 sm:gap-4">
                {steps.map((step, index) => {
                    const stepNumber = index + 1;
                    const isCompleted = currentStep > stepNumber;
                    const isCurrent = currentStep === stepNumber;
                    const active = isCompleted || isCurrent;

                    return (
                        <div key={step.title} className="flex flex-col items-center text-center">
                            <div
                                className={`w-10 h-10 rounded-[8px] border flex items-center justify-center text-sm transition-colors ${
                                    isCurrent
                                        ? "bg-[#FFFFFF] border-[#FFFFFF] text-[#000000]"
                                        : isCompleted
                                            ? "bg-[#33BFFF] border-[#33BFFF] text-[#000000]"
                                            : "bg-[#101014] border-[#374151] text-[#A1A1AA]"
                                }`}
                            >
                                {step.icon}
                            </div>

                            <p
                                className={`mt-2 text-[12px] sm:text-[13px] font-medium ${
                                    active ? "text-[#FFFFFF]" : "text-[#A1A1AA]"
                                }`}
                            >
                                {stepNumber}. {step.title}
                            </p>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
