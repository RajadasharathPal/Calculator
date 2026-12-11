import { useState } from "react";

function Login1() {
     const[name,setName]= useState("");
     const[mail,setMail]= useState("");
      const[password,setPassword]= useState("");
      const[mobilenumber,setMobileNumber]= useState("");
       const[adress,setAdress]= useState("");
      const Loginkro=(e)=>{
        e.preventDefault();
        alert("login ho gya "+name);
        console.log(name);
         console.log(email);
      }
  return (
    <div style={{display:'flex', gap:'80px',marginTop:'2%',marginBottom:'2%',width:'96%',height:'40px',border : "6px solid green", padding:'20px',backgroundColor:'orange'}}>
    <form onSubmit={Loginkro}>
        <label>Name</label>
            <input type='text' value={name} placeholder='Niraj' onChange={(e)=>setName(e.target.value)}/>

             <label>email</label>
            <input type='text' value={mail} placeholder='Enter your email' onChange={(e)=>setMail(e.target.value)} />
            
              <label>Password</label>
    <input type='password'value={password}placeholder='Password' onChange={(e)=>setPassword(e.target.value)}/>
    
     <label>MobileNumber</label>
    <input type='text'value={mobilenumber}placeholder='MobileNumber' onChange={(e)=>setMobileNumber(e.target.value)}/>
   
 <label>Adress</label>
    <input type='text'value={adress}placeholder='Adress' onChange={(e)=>setAdress(e.target.value)}/>

    <button type="submit"> Login </button>
    </form>
    
</div>

  )
}

export default Login1