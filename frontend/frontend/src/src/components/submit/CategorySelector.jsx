import Card from "../ui/Card";

export default function CategorySelector({

    categories,

    selected,

    onSelect,

}) {

    return (

        <div
            className="
            grid
            grid-cols-1
            md:grid-cols-2
            xl:grid-cols-3
            gap-5"
        >

            {

                categories.map(category => (

                    <Card

                        key={category.category_id}

                        onClick={() => onSelect(category)}

                        className={`
                        cursor-pointer
                        text-center
                        py-10
                        transition-all
                        duration-300
                        hover:border-[#5865F2]
                        ${
                            selected?.category_id === category.category_id
                                ? "border-[#5865F2] ring-2 ring-[#5865F2]"
                                : ""
                        }
                    `}

                    >

                        <h2 className="text-2xl font-bold">

                            {category.name}

                        </h2>

                    </Card>

                ))

            }

        </div>

    );

}