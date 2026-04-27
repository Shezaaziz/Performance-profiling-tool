import { useState } from "react";
import {
Play,
Spinner,
ArrowRight
} from "@phosphor-icons/react";

const EXAMPLES=[
"https://github.com",
"https://vercel.com",
"https://news.ycombinator.com",
];


export default function UrlProfiler({
onProfile,
loading
}){

const [url,setUrl]=useState("");


const submit=(e)=>{

e?.preventDefault();

if(!url.trim()) return;

let u=url.trim();

if(!/^https?:\/\//i.test(u)){
u="https://"+u;
}

onProfile(u);

};


return(

<form
onSubmit={submit}
data-testid="url-profiler-form"
>

<label className="
font-mono
text-[10px]
uppercase
tracking-[0.3em]
text-zinc-500
block
mb-3
">
▸ Target URL
</label>



<div className="
flex
items-center
gap-4
border-b
border-zinc-700
focus-within:border-white
transition-colors
pb-2
">

<span className="
font-mono
text-zinc-500
text-sm
">
$
</span>


<input
type="text"
value={url}
onChange={(e)=>
setUrl(e.target.value)
}
placeholder="example.com"
autoFocus

className="
flex-1
bg-transparent
border-0
outline-none
font-mono
text-xl
md:text-2xl
text-white
placeholder:text-zinc-700
"
/>



<button
type="submit"
disabled={
loading||
!url.trim()
}

className="
flex
items-center
gap-2
bg-white
text-black
px-5
py-2.5
font-mono
text-xs
uppercase
tracking-[0.2em]
hover:bg-zinc-200
disabled:bg-zinc-800
disabled:text-zinc-600
transition-colors
"
>

{loading
? (
<Spinner
size={14}
className="animate-spin"
/>
)
: (
<Play
size={14}
weight="fill"
/>
)}

{loading
? "Profiling"
: "Run"
}

</button>

</div>



<div className="
mt-4
flex
flex-wrap
gap-2
items-center
">

<span className="
font-mono
text-[10px]
uppercase
tracking-[0.3em]
text-zinc-600
">
Examples:
</span>


{EXAMPLES.map(ex=>(

<button
key={ex}
type="button"

onClick={()=>
setUrl(ex)
}

className="
font-mono
text-xs
text-zinc-500
hover:text-[color:var(--ai)]
transition-colors
border
border-zinc-800
px-2
py-1
hover:border-[color:var(--ai)]/50
"
>

{ex.replace(
"https://",
""
)}

</button>

))}

</div>

</form>

);

}
