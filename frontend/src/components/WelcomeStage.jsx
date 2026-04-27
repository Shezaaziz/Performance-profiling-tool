import {
Terminal,
ChartLine
} from "@phosphor-icons/react";


export default function WelcomeStage(){

const steps=[
{
k:"01",
t:"Target",
d:"Drop a URL or paste a Python snippet above."
},
{
k:"02",
t:"Measure",
d:"We capture DNS, TCP, TLS, TTFB, size, timing, memory."
},
{
k:"03",
t:"Optimise",
d:"Ask AI for a focused diagnosis and next steps."
},
];


return(

<div
className="
p-10
lg:p-16
"
data-testid="welcome-stage"
>

<div className="
grid
grid-cols-1
md:grid-cols-3
gap-px
bg-zinc-800/70
">

{steps.map(s=>(

<div
key={s.k}
className="
bg-[#050505]
p-8
"
>

<div className="
font-mono
text-xs
text-zinc-600
mb-4
">
{s.k}
</div>


<div className="
font-display
font-bold
text-2xl
tracking-tight
mb-2
">
{s.t}
</div>


<div className="
text-sm
text-zinc-500
leading-relaxed
">
{s.d}
</div>

</div>

))}

</div>



<div className="
mt-10
flex
items-center
gap-3
font-mono
text-xs
text-zinc-600
">

<Terminal
size={16}
/>

<span>
Awaiting input. No data logged without your command.
</span>

</div>

</div>

);

}
