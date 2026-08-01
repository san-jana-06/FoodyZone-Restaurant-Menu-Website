
import { useState } from "react";
import './App.css'
import Home from "./Home";
import Breakfast from "./Breakfast";
import Lunch from "./Lunch";
import Dinner from "./Dinner";
import All from "./All";
import Chatgpt from "./Chatgpt"
function App() {
  const[page,setPage]=useState("Home");

  return(
    <>

    {page==="Home" && <Home setPage={setPage}/>}
    
    {page==="Breakfast" && <Breakfast setPage={setPage}/>}
    
    {page==="Lunch" && <Lunch setPage={setPage}/>}
    
    {page==="Dinner" && <Dinner setPage={setPage}/>}
    {page==="Chatgpt" && <Chatgpt setpage={setPage}/>}
    
    </>

  )
}
   

export default App
