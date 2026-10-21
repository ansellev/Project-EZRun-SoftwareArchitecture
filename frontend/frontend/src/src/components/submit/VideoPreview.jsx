import { useMemo } from "react";

export default function VideoPreview({

url,

setUrl,

}){

const embedUrl=useMemo(()=>{

if(!url)return null;

const match=url.match(

/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&]+)/

);

if(!match)return null;

return `https://www.youtube.com/embed/${match[1]}`;

},[url]);

return(

<div className="glass rounded-3xl p-8 mt-10">

<h2

className="text-3xl font-bold mb-8"

>

Video Evidence

</h2>

<input

className="input"

placeholder="https://youtube.com/..."

value={url}

onChange={(e)=>

setUrl(e.target.value)

}

/>

{

embedUrl&&(

<div className="mt-8">

<iframe

className="w-full aspect-video rounded-2xl"

src={embedUrl}

allowFullScreen

title="preview"

/>

</div>

)

}

</div>

);

}