import {
    FaDesktop,
    FaPlaystation,
    FaXbox,
    FaMobileAlt,
} from "react-icons/fa";

const platforms=[

{

name:"PC",

icon:<FaDesktop/>

},

{

name:"PS5",

icon:<FaPlaystation/>

},

{

name:"Xbox",

icon:<FaXbox/>

},

{

name:"Switch",

icon:"🎮"

},

{

name:"Mobile",

icon:<FaMobileAlt/>

}

];

export default function PlatformSelector({

platform,

setPlatform,

}){

return(

<div className="mt-10">

<h2

className="text-3xl font-bold mb-8"

>

Platform

</h2>

<div

className="
grid
grid-cols-2
md:grid-cols-5
gap-5"

>

{

platforms.map(item=>(

<button

key={item.name}

type="button"

onClick={()=>

setPlatform(item.name)

}

className={`

p-8

rounded-2xl

border

transition

hover:border-[#5865F2]

${

platform===item.name

?

"border-[#5865F2] bg-[#5865F2]/10"

:

"border-slate-700 bg-[#2B2D31]"

}

`}

>

<div className="text-4xl">

{item.icon}

</div>

<div className="mt-4 font-bold">

{item.name}

</div>

</button>

))

}

</div>

</div>

);

}