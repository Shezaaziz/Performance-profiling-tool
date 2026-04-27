import { Lightning } from "@phosphor-icons/react";

export default function Header(){

const now=
new Date()
.toISOString()
.slice(0,19)
.replace("T"," ");


return(

<header className="
border-b
border-zinc-800
relative
overflow-hidden
">

<div className="
absolute
top-0
left-0
w-full
h-px
bg-cyan-400/50
animate-scan
"/>


<div className="
flex
items-end
justify-between
px-6
lg:px-10
pt-10
pb-8
gap-8
">

<div>

<div className="
flex
items-center
gap-3
mb-4
">

<div className="
w-8
h-8
bg-white
flex
items-center
justify-center
">
<Lightning
size={18}
weight="fill"
className="text-black"
/>
</div>


<span className="
font-mono
text-xs
uppercase
tracking-[0.3em]
text-zinc-400
">
PERF // PROFILER
</span>

</div>



<h1 className="
font-display
font-black
tracking-tighter
text-4xl
sm:text-5xl
lg:text-6xl
leading-[0.9]
">
Measure what matters.
<br/>

<span className="text-zinc-500">
Kill what's slow.
</span>

</h1>


<p className="
mt-4
text-sm
text-zinc-400
max-w-xl
leading-relaxed
">
A dark control-room for profiling URLs and Python snippets.
Raw metrics, zero fluff, AI analysis on tap.
</p>

</div>



<div className="
hidden
lg:flex
flex-col
items-end
gap-1
font-mono
text-xs
text-zinc-500
">

<span className="
text-[color:var(--fast)]
">
● SYSTEM · NOMINAL
</span>

<span>
UTC {now}
</span>

</div>

</div>



<div className="
border-t
border-zinc-800
bg-[#0A0A0A]
overflow-hidden
">

<div className="
whitespace-nowrap
py-2
animate-ticker
font-mono
text-[10px]
uppercase
tracking-[0.3em]
text-zinc-600
">

DNS · TCP · TLS · TTFB · DOWNLOAD ·
LCP · FID · CLS · INP · MEMORY ·
P50 · P95 · P99 · SIZE · TRANSFER ·

</div>

</div>

</header>

);

}
