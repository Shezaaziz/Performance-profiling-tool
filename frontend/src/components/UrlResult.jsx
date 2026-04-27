import {
BarChart,
Bar,
Cell,
XAxis,
YAxis,
Tooltip,
ResponsiveContainer,
RadarChart,
PolarGrid,
PolarAngleAxis,
PolarRadiusAxis,
Radar,
} from "recharts";

import {
signalColor,
signalLabel
} from "../lib/format";

const tooltipStyle={
backgroundColor:"#0A0A0A",
border:"1px solid #27272A",
borderRadius:0,
fontFamily:"JetBrains Mono, monospace",
fontSize:"11px",
color:"#fafafa",
};

export default function UrlResult({data,label}){

if(!data) return null;

const{
timings={},
vitals={},
overall_score,
status_code,
size_kb,
content_type,
server,
host,
ip
}=data;

const timingBars=[
{name:"DNS",ms:timings.dns_ms||0,color:"#00E599"},
{name:"TCP",ms:timings.tcp_ms||0,color:"#00E5FF"},
{name:"TLS",ms:timings.tls_ms||0,color:"#FFB020"},
{name:"TTFB",ms:timings.ttfb_ms||0,color:"#FF4A4A"},
{name:"DL",ms:timings.download_ms||0,color:"#FAFAFA"},
];

const radarData=[
{metric:"DNS",value:vitals.dns||0},
{metric:"TCP",value:vitals.tcp||0},
{metric:"TLS",value:vitals.tls||0},
{metric:"TTFB",value:vitals.ttfb||0},
{metric:"DOWNLOAD",value:vitals.download||0},
{metric:"SIZE",value:vitals.size||0},
];

const bento=[
{
label:"OVERALL SCORE",
value:overall_score,
suffix:"/100",
color:signalColor(overall_score),
},
{
label:"STATUS",
value:status_code,
color:"var(--fast)",
},
{
label:"TOTAL TIME",
value:(timings.total_ms||0).toFixed(0),
suffix:"ms",
color:"var(--text)",
},
{
label:"PAYLOAD",
value:size_kb,
suffix:"KB",
color:"var(--text)",
},
];

return(

<div className="p-6 lg:p-10">

<div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-800/70">

{bento.map(b=>(

<div
key={b.label}
className="bg-[#0A0A0A] p-6"
>

<div className="font-mono text-[10px] text-zinc-500 mb-3">
{b.label}
</div>

<div
className="font-mono font-bold text-4xl"
style={{color:b.color}}
>
{b.value}
{b.suffix&&(
<span className="text-lg ml-1 text-zinc-500">
{b.suffix}
</span>
)}
</div>

</div>

))}

</div>



<div className="grid grid-cols-1 lg:grid-cols-5 gap-px bg-zinc-800/70 mt-px">

<div className="bg-[#0A0A0A] p-6 lg:col-span-3">

<div style={{height:240}}>

<ResponsiveContainer>

<BarChart
data={timingBars}
layout="vertical"
>

<XAxis type="number"/>
<YAxis type="category" dataKey="name"/>
<Tooltip contentStyle={tooltipStyle}/>

<Bar dataKey="ms">

{timingBars.map((e,i)=>(
<Cell
key={i}
fill={e.color}
/>
))}

</Bar>

</BarChart>

</ResponsiveContainer>

</div>

</div>



<div className="bg-[#0A0A0A] p-6 lg:col-span-2">

<div style={{height:240}}>

<ResponsiveContainer>

<RadarChart data={radarData}>

<PolarGrid/>

<PolarAngleAxis dataKey="metric"/>

<PolarRadiusAxis domain={[0,100]}/>

<Radar
dataKey="value"
stroke="#00E5FF"
fill="#00E5FF"
fillOpacity={0.25}
/>

</RadarChart>

</ResponsiveContainer>

</div>

</div>

</div>



<div className="
mt-px
bg-[#0A0A0A]
border-t
border-zinc-800
p-6
">

<div className="
font-mono
text-[10px]
uppercase
tracking-[0.3em]
text-zinc-500
mb-4
">
▸ Raw Breakdown
</div>


<div className="
grid
grid-cols-2
md:grid-cols-3
lg:grid-cols-5
gap-4
">

{timingBars.map(t=>(

<div
key={t.name}
className="border-l-2 pl-3"
style={{
borderColor:t.color
}}
>

<div className="
font-mono
text-[10px]
text-zinc-500
uppercase
">
{t.name}
</div>


<div className="
font-mono
text-xl
text-white
mt-1
">
{t.ms.toFixed(2)}

<span className="
text-sm
text-zinc-500
">
 ms
</span>

</div>

</div>

))}

</div>

</div>



</div>

);

}
