export default function PageHeader({

    title,

    subtitle,

    action,

}) {

    return (

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10 pb-6 border-b border-slate-800">

            <div>

                <h1 className="text-4xl font-extrabold text-white tracking-tight">

                    {title}

                </h1>

                {subtitle && (

                    <p className="text-slate-400 mt-2 text-base md:text-lg">

                        {subtitle}

                    </p>

                )}

            </div>

            {action && (

                <div className="flex items-center gap-3 self-start md:self-auto">

                    {action}

                </div>

            )}

        </div>

    );

}