import "./App.css";
import "./index.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import { Toaster } from "sonner";

function App(){

return(

<div className="App grain">

<BrowserRouter>

<Routes>

<Route
path="/"
element={<Dashboard />}
/>

</Routes>

</BrowserRouter>


<Toaster
position="top-right"
theme="dark"

toastOptions={{
style:{
background:"#0A0A0A",
border:"1px solid #27272A",
borderRadius:0,
color:"#FAFAFA",
fontFamily:"'JetBrains Mono', monospace",
fontSize:"12px",
},
}}
/>

</div>

);

}

export default App;
