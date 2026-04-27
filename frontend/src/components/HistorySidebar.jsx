import {
Trash,
ClockCounterClockwise,
Globe,
Code
} from "@phosphor-icons/react";

export default function HistorySidebar({
items=[],
onSelect,
onClear,
activeId
}){

return(

<div
className="
p-5
h-full
flex
flex-col
"
data-testid="history-sidebar"
>

<div className="
flex
items-center
justify-between
mb-5
">

<div className="
flex
items-center
gap-2
text-xs
font-mono
uppercase
tracking-[0.25em]
text-zinc-500
">
<ClockCounterClockwise size={14}/>
Log
</div>


{items.length>0&&(
<button
onClick={onClear}
className="
text-zinc-600
hover:text-[color:var(--slow)]
transition-colors
"
>
<Trash size={14}/>
</button>
)}

</div>



{items.length===0
? (

<div className="
font-mono
text-[10px]
text-zinc-700
uppercase
tracking-[0.2em]
">
// empty
</div>

)

: (

<div className="
flex-1
overflow-y-auto
-mx-2
">

{items.map(item=>{

const isActive=
item.id===activeId;

const Icon=
item.profile_type==="url"
? Globe
: Code;

const score=
item.result?.overall_score;

const avg=
item.result?.avg_ms;


return(

<button
key={item.id}
onClick={()=>
onSelect(item)
}

className={`
w-full
text-left
px-2
py-3
border-l-2
hover:bg-[#0A0A0A]
transition-colors
${
isActive
? "border-l-white bg-[#0A0A0A]"
: "border-l-transparent"
}
`}
>

<div className="
flex
items-center
gap-2
mb-1
">

<Icon
size={12}
className="
text-zinc-500
shrink-0
"
/>

<span className="
font-mono
text-[10px]
text-zinc-600
uppercase
tracking-[0.15em]
">
{item.profile_type}
</span>


{score!=null&&(
<span
className="
ml-auto
font-mono
text-[10px]
"
style={{
color:
score>=75
? "var(--fast)"
: score>=40
? "var(--warn)"
: "var(--slow)"
}}
>
{score}
</span>
)}


{avg!=null&&(
<span className="
ml-auto
font-mono
text-[10px]
text-[color:var(--ai)]
">
{avg}ms
</span>
)}

</div>



<div className="
font-mono
text-xs
text-zinc-200
truncate
">
{item.label}
</div>


<div className="
font-mono
text-[9px]
text-zinc-700
mt-1
">
{new Date(
item.created_at
).toLocaleTimeString()}
</div>


</button>

);

})}

</div>

)}

</div>

);

}
