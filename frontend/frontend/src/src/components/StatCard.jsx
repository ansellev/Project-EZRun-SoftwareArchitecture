export default function StatCard({

    title,

    value,

    icon,

    color,

    subtitle,

}) {

    return (

        <div

            className="

            group

            relative

            overflow-hidden

            rounded-3xl

            border

            border-slate-800

            bg-[#23272A]

            p-7

            transition-all

            duration-300

            hover:-translate-y-2

            hover:border-[#5865F2]

            hover:shadow-[0_0_30px_rgba(88,101,242,0.15)]

        ">

            {/* Glow */}

            <div

                className="

                absolute

                -right-10

                -top-10

                h-36

                w-36

                rounded-full

                bg-[#5865F2]/10

                blur-3xl">

            </div>

            <div className="relative flex justify-between">

                <div>

                    <p

                        className="

                        text-sm

                        uppercase

                        tracking-wider

                        text-slate-400">

                        {title}

                    </p>

                    <h2

                        className={`

                        mt-3

                        text-5xl

                        font-black

                        ${color}

                        `}>

                        {value}

                    </h2>

                    <p

                        className="

                        mt-4

                        text-slate-500

                        text-sm">

                        {subtitle}

                    </p>

                </div>

                <div

                    className="

                    flex

                    h-16

                    w-16

                    items-center

                    justify-center

                    rounded-2xl

                    bg-slate-800

                    text-3xl

                    text-slate-300

                    transition

                    group-hover:scale-110">

                    {icon}

                </div>

            </div>

        </div>

    );

}