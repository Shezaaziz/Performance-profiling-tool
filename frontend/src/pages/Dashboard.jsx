import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Pulse, Code, Gauge } from "@phosphor-icons/react";

import Header from "../components/Header";
import UrlProfiler from "../components/UrlProfiler";
import CodeProfiler from "../components/CodeProfiler";
import ResultStage from "../components/ResultStage";
import HistorySidebar from "../components/HistorySidebar";
import WelcomeStage from "../components/WelcomeStage";

const getSessionId=()=>
localStorage.getItem("perf_session")||
(
localStorage.setItem(
"perf_session",
Math.random().toString(36).slice(2)
),
localStorage.getItem("perf_session")
);


const API=
process.env.REACT_APP_BACKEND_URL
? `${process.env.REACT_APP_BACKEND_URL}/api`
: "http://localhost:8000/api";



export default function Dashboard(){

const [sessionId]=useState(getSessionId);

const [mode,setMode]=useState("url");

const [result,setResult]=useState(null);

const [loading,setLoading]=useState(false);

const [history,setHistory]=useState([]);




const loadHistory=useCallback(async()=>{

try{

const res=await axios.get(
`${API}/profile/history/${sessionId}`
);

setHistory(
res.data.items||[]
);

}
catch(e){
console.error(e);
}

},[sessionId]);


useEffect(()=>{
loadHistory();
},[loadHistory]);



const handleUrl=async(url)=>{

setLoading(true);

try{

const res=await axios.post(
`${API}/profile/url`,
{
url,
session_id:sessionId
}
);

setResult({
profile_type:"url",
data:res.data.result,
label:url,
id:res.data.id
});

toast.success(
`PROFILED // ${new URL(url).hostname}`
);

loadHistory();

}
catch(e){

toast.error(
e.response?.data?.detail||
"URL profile failed"
);

}
finally{
setLoading(false);
}

};



const handleCode=async(
code,
iterations
)=>{

setLoading(true);

try{

const res=await axios.post(
`${API}/profile/code`,
{
code,
iterations,
session_id:sessionId
}
);

setResult({
profile_type:"code",
data:res.data.result,
label:"Python Snippet",
id:res.data.id
});

toast.success(
"CODE PROFILE COMPLETE"
);

loadHistory();

}
catch(e){

toast.error(
e.response?.data?.detail||
"Code profile failed"
);

}
finally{
setLoading(false);
}

};



const selectHistory=(item)=>{

setMode(
item.profile_type
);

setResult({
profile_type:item.profile_type,
data:item.result,
label:item.label,
id:item.id,
ai_insight:item.ai_insight
});

};



const clearHistory=()=>{
setHistory([]);
setResult(null);

toast.message(
"HISTORY // cleared"
);
};



return(

<div className="min-h-screen relative z-10">

<Header/>


<div className="
grid
grid-cols-1
lg:grid-cols-12
gap-px
bg-zinc-800/70
">

<aside className="
lg:col-span-3
xl:col-span-2
bg-[#050505]
min-h-[60vh]
">

<HistorySidebar
items={history}
onSelect={selectHistory}
onClear={clearHistory}
activeId={result?.id}
/>

</aside>



<main className="
lg:col-span-9
xl:col-span-10
bg-[#050505]
">

<div className="
border-b
border-zinc-800
flex
">


<button
onClick={()=>
setMode("url")
}

className={`
flex items-center gap-2
px-6 py-4
font-mono text-xs uppercase
tracking-[0.25em]
border-r border-zinc-800
${
mode==="url"
? "text-white bg-[#0A0A0A] border-b-2 border-b-white -mb-px"
: "text-zinc-500"
}
`}
>

<Gauge size={16}/>
URL Profile

</button>




<button
onClick={()=>
setMode("code")
}

className={`
flex items-center gap-2
px-6 py-4
font-mono text-xs uppercase
tracking-[0.25em]
border-r border-zinc-800
${
mode==="code"
? "text-white bg-[#0A0A0A] border-b-2 border-b-white -mb-px"
: "text-zinc-500"
}
`}
>

<Code size={16}/>
Code Profile

</button>




<div className="
ml-auto
flex
items-center
px-6
text-xs
font-mono
text-zinc-500
gap-2
">

<Pulse
size={14}
weight="fill"
className="
text-[color:var(--fast)]
animate-scan
"
/>

<span>LIVE</span>

</div>

</div>





<div className="p-6 lg:p-10">

{mode==="url"

? (

<UrlProfiler
onProfile={handleUrl}
loading={loading}
/>

)

: (

<CodeProfiler
onProfile={handleCode}
loading={loading}
/>

)

}

</div>





<div className="
border-t
border-zinc-800
">

{result

? (

<ResultStage
result={result}
sessionId={sessionId}
/>

)

: (

<WelcomeStage/>

)

}

</div>


</main>

</div>

</div>

);

}
