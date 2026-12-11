import React from 'react'
import { Link, useNavigate } from 'react-router-dom'


function Header() {
  const navigate = useNavigate();
  return (
    <>
    <ul style={{display:'flex',gap:'20px',textAlign:'center'}}>
      <li><Link to = '/'>Home </Link></li>
       <li><Link to = '/about'>About </Link></li>
    <li><Link to = '/b'>Contact</Link></li>
        <li><Link to = '/C'>ITHiring</Link></li>
        
        <select
        onChange={(e) => {
          if (e.target.value) {
            navigate(e.target.value);
          }
        }}
        defaultValue=""
      >
        <option value="" disabled>Services</option>
        <option value="/bpo">BPO</option>
        <option value="/app-development">White Collar</option>
        <option value="/crm-development">Consultant</option>
       
      </select>

    <button style={{backgroundColor:'red'}}><Link to = '/b' style={{color:'white'}}>Login </Link></button>
      
    </ul>
    </>
  )
}

export default Header