import React, { useState } from 'react'


function Counter() {
    const[ count, setCount] = useState(0);
        const[name,setName]= useState("");

const increment=(e)=>{
    setCount(count+1);
}
const decrement=(e)=>{
    setCount(count-1);
}


const reset=(e)=>{
    setCount(0);
}

const  firstname=(e)=>{
    setName("Raja");
}
const lastname=(e)=>{
    setName("Pal");
}
const reset2=(e)=>{
    setName("");
}

  return (
    <div>
        <button onClick={increment}style={{backgroundColor:"red",borderRadius:"5px",color:"white"}}>  + </button>

<h4>{count}</h4>

 <button onClick={decrement}style={{backgroundColor:"red",borderRadius:"5px",color:"white"}}>  - </button>

<button onClick={reset}style={{backgroundColor:"red",borderRadius:"5px",color:"white"}}>  reset </button>



  <button onClick={firstname}style={{backgroundColor:"red",borderRadius:"5px",color:"white"}}>  first name </button>

<h4>{name}</h4>

 <button onClick={lastname}style={{backgroundColor:"red",borderRadius:"5px",color:"white"}}>  last name </button>

<button onClick={reset2}style={{backgroundColor:"red",borderRadius:"5px",color:"white"}}>  reset </button>

 </div>
  )
}

export default Counter