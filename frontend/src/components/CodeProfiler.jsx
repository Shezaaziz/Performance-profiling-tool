import { useState } from "react";
import {
Play,
Spinner
} from "@phosphor-icons/react";

const PRESETS=[
{
name:"Fibonacci (recursive)",
code:`def fib(n):
    return n if n < 2 else fib(n-1)+fib(n-2)
fib(22)`
},
{
name:"List comprehension",
code:`squares=[i*i for i in range(100000)]
total=sum(squares)`
},
{
name:"Dict build",
code:`d={}
for i in range(50000):
    d[i]=i*i
len(d)`
}
];


export default function CodeProfiler({
onProfile,
loading
}){

const [code,setCode]=useState(
PRESETS[0].code
);

const [iterations,setIterations]=useState(10);


const submit=(e)=>{
e?.preventDefault();

if(!code.trim()) return;

onProfile(
code,
Math.min(
100,
Math.max(
1,
Number(iterations)||1
)
)
);

};



return(

<form
onSubmit={submit}
data-testid="code-profiler-form"
>

<div className="
flex
items-center
justify-between
mb-3
">

<label className="
font-mono
text-[10px]
uppercase
tracking-[0.3em]
text-zinc-500
">
▸ Python snippet
</label>


<div className="flex gap-2">

{PRESETS.map(p=>(

<button
key={p.name}
type="button"
onClick={()=>
setCode(p.code)
}

className="
font-mono
text-[10px]
text-zinc-500
hover:text-[color:var(--ai)]
uppercase
tracking-[0.15em]
border
border-zinc-800
px-2
py-1
"
>

{p.name}

</button>

))}

</div>

</div>



<div className="
bg-[#050505]
border
border-zinc-800
">

<div className="
flex
items-center
justify-between
border-b
border-zinc-800
px-4
py-2
bg-[#0A0A0A]
">

<span className="
font-mono
text-[10px]
uppercase
tracking-[0.3em]
text-zinc-600
">
profile.py
</span>

</div>



<textarea
value={code}
onChange={(e)=>
setCode(
e.target.value
)
}
rows={10}
spellCheck={false}

className="
w-full
bg-transparent
border-0
outline-none
font-mono
text-sm
text-zinc-200
p-4
resize-y
"
/>

</div>



<div className="
mt-4
flex
items-center
justify-between
gap-4
">

<div className="
flex
items-center
gap-3
">

<label className="
font-mono
text-[10px]
uppercase
tracking-[0.3em]
text-zinc-500
">
Iterations
</label>


<input
type="number"
min="1"
max="100"
value={iterations}

onChange={(e)=>
setIterations(
e.target.value
)
}

className="
w-20
bg-transparent
border-b
border-zinc-700
font-mono
text-white
text-sm
px-2
py-1
outline-none
"
/>

</div>



<button
type="submit"
disabled={loading}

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
? "Executing"
: "Execute"
}

</button>

</div>



<p className="
mt-3
font-mono
text-[10px]
text-zinc-600
">
NOTE · sandboxed · disallows os / subprocess / file access
</p>

</form>

);

}
