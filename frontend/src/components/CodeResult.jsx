import {
  BarChart, Bar, LineChart, Line,
  XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid, Cell
} from "recharts";

const tooltipStyle = {
  backgroundColor: "#0A0A0A",
  border: "1px solid #27272A",
  borderRadius: 0,
  fontFamily: "'JetBrains Mono', monospace",
  fontSize: "11px",
  color: "#fafafa",
};

export default function CodeResult({ data, label }) {
  if (!data.ok) {
    return (
      <div className="p-6 lg:p-10" data-testid="code-result-error">
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500 mb-3">
          ▸ Execution Failed
        </div>

        <div className="bg-[#0A0A0A] border border-[color:var(--slow)]/40 p-6">
          <div className="font-mono text-xs text-[color:var(--slow)] uppercase tracking-[0.25em] mb-2">
            {data.error_type || "Error"}
          </div>

          <pre className="font-mono text-sm text-zinc-200 whitespace-pre-wrap">
            {data.error}
          </pre>
        </div>
      </div>
    );
  }

  const {
    durations_ms,
    min_ms,
    max_ms,
    avg_ms,
    median_ms,
    stdev_ms,
    total_ms,
    peak_memory_kb,
    iterations
  } = data;

  const seriesData = durations_ms.map((v,i)=>({
    iter:i+1,
    ms:v
  }));

  const maxD=Math.max(...durations_ms);
  const minD=Math.min(...durations_ms);

  const getBarColor=(v)=>{
    if(maxD===minD) return "#00E599";
    const ratio=(v-minD)/(maxD-minD);

    if(ratio<0.33) return "#00E599";
    if(ratio<0.66) return "#FFB020";
    return "#FF4A4A";
  };

  const bento=[
    {
      label:"AVG TIME",
      value:avg_ms.toFixed(2),
      suffix:"ms",
      color:"var(--text)",
      sub:"mean runtime"
    },
    {
      label:"MEDIAN",
      value:median_ms.toFixed(2),
      suffix:"ms",
      color:"var(--ai)",
      sub:"p50"
    },
    {
      label:"STDEV",
      value:stdev_ms.toFixed(2),
      suffix:"ms",
      color:stdev_ms < avg_ms*0.1
        ? "var(--fast)"
        : "var(--warn)",
      sub:"volatility"
    },
    {
      label:"PEAK MEM",
      value:peak_memory_kb.toFixed(1),
      suffix:"KB",
      color:"var(--text)",
      sub:"tracemalloc"
    }
  ];

  return (
    <div className="p-6 lg:p-10" data-testid="code-result">

      <div className="mb-6 flex items-end justify-between flex-wrap gap-2">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500 mb-1">
            Run
          </div>

          <div className="font-mono text-lg text-white">
            {label}
          </div>

          <div className="font-mono text-[10px] text-zinc-600 mt-1">
            min {min_ms.toFixed(2)}ms ·
            max {max_ms.toFixed(2)}ms ·
            total {total_ms.toFixed(1)}ms ·
            {iterations} runs
          </div>
        </div>
      </div>


      <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-800/70">
        {bento.map((b)=>(
          <div key={b.label} className="bg-[#0A0A0A] p-6">
            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500 mb-3">
              {b.label}
            </div>

            <div
              className="font-mono font-bold text-4xl lg:text-5xl tracking-tight"
              style={{color:b.color}}
            >
              {b.value}
              <span className="text-xl ml-1 text-zinc-500">
                {b.suffix}
              </span>
            </div>

            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-600 mt-2">
              {b.sub}
            </div>
          </div>
        ))}
      </div>


      <div className="grid grid-cols-1 lg:grid-cols-5 gap-px bg-zinc-800/70 mt-px">

        <div className="bg-[#0A0A0A] p-6 lg:col-span-3">

          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500 mb-4">
            ▸ Per-Iteration Runtime
          </div>

          <div style={{width:"100%",height:240}}>
            <ResponsiveContainer>
              <BarChart data={seriesData}>
                <CartesianGrid stroke="#27272A" strokeDasharray="3 3" vertical={false}/>
                <XAxis dataKey="iter"/>
                <YAxis/>
                <Tooltip contentStyle={tooltipStyle}/>

                <Bar dataKey="ms">
                  {seriesData.map((entry,i)=>(
                    <Cell
                      key={i}
                      fill={getBarColor(entry.ms)}
                    />
                  ))}
                </Bar>

              </BarChart>
            </ResponsiveContainer>
          </div>

        </div>


        <div className="bg-[#0A0A0A] p-6 lg:col-span-2">

          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500 mb-4">
            ▸ Timing Trend
          </div>

          <div style={{width:"100%",height:240}}>
            <ResponsiveContainer>
              <LineChart data={seriesData}>
                <CartesianGrid stroke="#27272A" strokeDasharray="3 3" vertical={false}/>
                <XAxis dataKey="iter"/>
                <YAxis/>
                <Tooltip contentStyle={tooltipStyle}/>

                <Line
                  type="monotone"
                  dataKey="ms"
                  stroke="#00E5FF"
                  strokeWidth={2}
                  dot={{fill:"#00E5FF",r:2}}
                />

              </LineChart>
            </ResponsiveContainer>
          </div>

        </div>

      </div>

    </div>
  );
}
