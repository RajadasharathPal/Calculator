import React, { useState } from 'react'

function Calcultor() {
  const[input,setInput]= useState("");
  //new value add kr rha hai ye code
  const handleClick = (value) =>{
    setInput((prev) => prev + value);
  };
  // reset krne ke liye
  const clearInput = () =>{
    setInput("");
  };
  // Number finite digit hai ki nhi yahi check karta hai
  const calculate = ()=>{
 try{
  const result = Function(
    `"use strict";return(${input})`
  )();

  if (!Number.isFinite(result)){
    setInput("Error");
    return;
  }

  setInput(String(result));
}catch{
  setInput("Error");
}
  };
  return (
    <div style={{width:"300px",margin:"50px auto",padding:"20px",background:"#222",borderRadius:"12px",color:"white"}}>
<h2>My Calculator</h2>
<input type='text'value={input} readOnly placeholder='0'style={{width:"100%",padding:"15px",fontSize:"24px",boxSizing:"border-box",marginBottom:"15px"}}/>
   <div style={{display:"grid",gridTemplateColumns:"repeat(4, 1fr",gap:"10px"}}>
    {["7","8","9","+",
      "4","5","6","-",
      "1","2","3","*",
      "0",".","=","/",
      "sin","cos","tan","%"
    ].map((item)=>(
      <button key={item}
      onClick={()=>
        item ==="="
        ?calculate()
        :handleClick(item)
      }
      style={{padding:"15px",fontSize:"20px",cursor:"pointer",background:"#555",color:"white",border:"none",borderRadius:"8px"}}>{item}</button>
    ))}
    <button onClick={clearInput}style={{gridColumn:"span 4",padding:"12px",background:"red",color:"white",border:"none",cursor:"pointer"}}>CLEAR</button>


    
   </div>
    </div>
  )
}

export default Calcultor;