export default function EmptyState({

    title,

    description,

}) {

    return (

        <div
            className="
            rounded-2xl
            border
            border-dashed
            border-slate-700
            py-16
            text-center">

            <h3
                className="
                text-2xl
                font-semibold">

                {title}

            </h3>

            <p
                className="
                mt-3
                text-slate-400">

                {description}

            </p>

        </div>

    );

}