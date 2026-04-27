import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Sparkle, SpinnerGap } from "@phosphor-icons/react";

import UrlResult from "./UrlResult";
import CodeResult from "./CodeResult";

const API = process.env.REACT_APP_BACKEND_URL
? `${process.env.REACT_APP_BACKEND_URL}/api`
: "http://localhost:8000/api";


export default function ResultStage({
result,
sessionId,
onInsightSaved
}){

const [aiLoading,setAiLoading]=useState(false);

const [aiText,setAiText]=useState(
result?.ai_insight || ""
);

if(!result) return null;


const runAI=async()=>{

try{

setAiLoading(true);

const res=await axios.post(
`${API}/profile/ai-insight`,
{
profile_type:result.profile_type,
profile_data:result.data,
session_id:sessionId
}
);

setAiText(
res.data.insight
);

onInsightSaved?.(
res.data.insight
);

}
catch(e){

toast.error(
"AI insight failed"
);

}
finally{

setAiLoading(false);

}

};



return(

<div className="fade-up">

{result.profile_type==="url"

? (
<UrlResult
data={result.data}
label={result.label}
/>
)

: (
<CodeResult
data={result.data}
/>
)

}



<div className="
border-x
border-b
border-zinc-900
bg-black
mt-px
p-8
lg:p-10
">

<div className="
text-cyan-400
font-mono
text-[11px]
tracking-[0.3em]
uppercase
mb-5
">
✦ CLAUDE • SONNET 4.5
</div>


<h2 className="
text-3xl
lg:text-4xl
font-bold
tracking-tight
mb-6
">
AI Performance Analysis
</h2>



{aiText && (

<div className="
font-mono
text-sm
text-zinc-400
leading-relaxed
whitespace-pre-line
mb-8
">
{aiText}
</div>

)}



<button
onClick={runAI}
disabled={aiLoading}

className="
flex
items-center
gap-2
border
border-cyan-400
text-cyan-400
px-6
py-3
font-mono
text-xs
uppercase
tracking-[0.3em]
hover:bg-cyan-400/10
disabled:opacity-50
transition-colors
"
>

{aiLoading

? (
<SpinnerGap
size={14}
className="animate-spin"
/>
)

: (
<Sparkle size={14}/>
)

}


{aiLoading
? "Analyzing"
: "Re-Analyze"
}

</button>

</div>

</div>

);

}
