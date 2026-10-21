import { FaClock } from "react-icons/fa";

export default function TimePicker({

    time,

    setTime,

}) {

    function update(field, value) {

        value = value.replace(/\D/g, "");

        setTime({

            ...time,

            [field]: value,

        });

    }

    function TimeInput({

        label,

        field,

        maxLength,

        placeholder,

    }) {

        return (

            <div className="flex flex-col items-center">

                <label

                    className="
                    text-slate-400
                    mb-3
                    uppercase
                    tracking-wider
                    text-sm"

                >

                    {label}

                </label>

                <input

                    value={time[field]}

                    onChange={(e)=>

                        update(field,e.target.value)

                    }

                    maxLength={maxLength}

                    placeholder={placeholder}

                    className="
                    w-28
                    h-24
                    rounded-2xl
                    bg-[#2B2D31]
                    border
                    border-slate-700
                    text-center
                    text-4xl
                    font-black
                    text-white
                    outline-none
                    focus:border-[#5865F2]
                    focus:ring-2
                    focus:ring-[#5865F2]
                    transition"

                />

            </div>

        );

    }

    return (

        <div className="glass p-10 rounded-3xl">

            <div className="flex items-center gap-3 mb-10">

                <FaClock className="text-[#5865F2] text-3xl"/>

                <h2 className="text-3xl font-bold">

                    Run Time

                </h2>

            </div>

            <div

                className="
                grid
                grid-cols-2
                md:grid-cols-4
                gap-8"

            >

                <TimeInput

                    label="Hours"

                    field="hours"

                    maxLength={2}

                    placeholder="00"

                />

                <TimeInput

                    label="Minutes"

                    field="minutes"

                    maxLength={2}

                    placeholder="00"

                />

                <TimeInput

                    label="Seconds"

                    field="seconds"

                    maxLength={2}

                    placeholder="00"

                />

                <TimeInput

                    label="Milliseconds"

                    field="milliseconds"

                    maxLength={3}

                    placeholder="000"

                />

            </div>

        </div>

    );

}