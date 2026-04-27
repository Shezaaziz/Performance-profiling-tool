module.exports = {
content: [
"./public/index.html",
"./src/**/*.{js,jsx,ts,tsx}",
],

safelist: [
"grid",
"grid-cols-1",
"grid-cols-2",
"grid-cols-4",
"grid-cols-5",
"lg:grid-cols-12",
"lg:col-span-2",
"lg:col-span-3",
"lg:col-span-9",
"lg:col-span-10",

"flex",
"items-center",
"items-end",
"justify-between",

"text-4xl",
"text-5xl",
"text-6xl",

"bg-zinc-800/70",
"bg-[#050505]",
"bg-[#0A0A0A]",

"border-zinc-800",
"border-b-2",
"border-b-white",

"text-white",
"text-zinc-500",
"text-zinc-600",

"animate-scan",
"animate-ticker"
],

theme:{
extend:{
colors:{
border:"hsl(var(--border))",
input:"hsl(var(--input))",
ring:"hsl(var(--ring))",
background:"hsl(var(--background))",
foreground:"hsl(var(--foreground))",
},
fontFamily:{
mono:["JetBrains Mono","monospace"],
sans:["IBM Plex Sans","sans-serif"],
display:["Cabinet Grotesk","sans-serif"],
},
},
},

plugins:[
require("tailwindcss-animate"),
],
}
