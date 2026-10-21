import {

    FaSearch,

} from "react-icons/fa";

export default function SearchInput({

    value,

    onChange,

    placeholder,

}){

    return(

<div className="relative">

<FaSearch

className="
absolute
left-4
top-1/2
-translate-y-1/2
text-slate-500"/>

<input

value={value}

onChange={onChange}

placeholder={placeholder}

className="
w-full
rounded-xl
border
border-slate-700
bg-[#2B2D31]
py-3
pl-12
pr-4
focus:outline-none
focus:border-[#5865F2]"/>

</div>

    );

}